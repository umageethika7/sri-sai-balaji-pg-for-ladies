"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import FacilitiesOrbit from "./FacilitiesOrbit";
import RevealHeading from "./RevealHeading";
import { PHONE_HREF, WHATSAPP_URL, roomWhatsAppUrl, rooms, type Room } from "@/lib/site";
import { srcSetFor } from "@/lib/images";
import styles from "./RoomsSection.module.css";

type DialogContent = { title: string; description: string; href: string; room?: number; studyTable: boolean };

const DEFAULT_DIALOG: DialogContent = {
  title: "your room",
  description: "Find out more about the room you have in mind.",
  href: WHATSAPP_URL,
  studyTable: false,
};

/** Included with every room; the study table is added for rooms that have one. */
const DIALOG_FACILITIES: { label: string; icon: ReactNode }[] = [
  {
    label: "Attached washroom & 24/7 hot water",
    icon: <path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 4 0M8 19l-1 2M16 19l1 2" />,
  },
  {
    label: "Three home-style meals a day",
    icon: <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7v2h3v9M17 3v18" />,
  },
  {
    label: "Daily room & bathroom cleaning",
    icon: <path d="M15 3 11.5 10M9 9.5l6 3-1.5 3.5c-.8 1.8-2.4 3.4-4.5 4.5L4 18c1.6-1.6 2.6-3.4 3.2-5.3ZM8.2 14.6l3.4 1.7" />,
  },
  {
    label: "Wi-Fi & biometric access",
    icon: <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 15.8a5 5 0 0 1 6.4 0M12 19.5v.01" />,
  },
];
const STUDY_TABLE = {
  label: "Study table & chair provided",
  icon: <path d="M3 9h12M5 9v11M13 9v11M5 14h8M16 20v-6h4v6M16 14V9.5a2 2 0 0 1 4 0V14" />,
};

export default function RoomsSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLAnchorElement | null>(null);
  const savedOverflowRef = useRef("");
  const [dialog, setDialog] = useState(DEFAULT_DIALOG);
  // The dialog body (with its heading) renders only once a room is opened, so the closed
  // dialog adds no hidden "Enquiry about your room" heading to the page search engines read.
  const [dialogUsed, setDialogUsed] = useState(false);
  // Room cards stay plain WhatsApp links until the dialog is known to work.
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    setEnhanced(typeof dialogRef.current?.showModal === "function");
  }, []);

  // Card contents rise in each time the row scrolls into view, from either direction,
  // and reset once it is fully off screen so the entrance replays.
  const cardsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) cards.classList.add("is-in-view");
        else if (!entry.isIntersecting) cards.classList.remove("is-in-view");
      },
      { threshold: [0, 0.2] },
    );
    observer.observe(cards);
    return () => observer.disconnect();
  }, []);

  function openRoom(event: MouseEvent<HTMLAnchorElement>, room: Room) {
    const roomDialog = dialogRef.current;
    if (!enhanced || !roomDialog) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (roomDialog.open) return;
    event.preventDefault();
    flushSync(() => {
      setDialogUsed(true);
      setDialog({
        title: room.dialogTitle,
        description: room.dialogDescription,
        href: roomWhatsAppUrl(room.sharing),
        room: room.sharing,
        studyTable: room.studyTable,
      });
    });
    openerRef.current = event.currentTarget;
    savedOverflowRef.current = document.body.style.overflow;
    roomDialog.showModal();
    document.body.style.overflow = "hidden";
  }

  function onDialogClose() {
    document.body.style.overflow = savedOverflowRef.current;
    openerRef.current?.focus({ preventScroll: true });
  }

  // Clicks on the backdrop land on the <dialog> itself, outside its box.
  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    const roomDialog = event.currentTarget;
    if (event.target !== roomDialog) return;
    const bounds = roomDialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      roomDialog.close();
  }

  return (
    <>
      <section id="rooms" className={styles.roomsSection} aria-labelledby="rooms-title">
        <div className={styles.roomsInner}>
          <div className={styles.roomsTop}>
            <div className="rooms-heading">
              <p className={styles.roomsKicker}>01 / YOUR ROOM</p>
              <RevealHeading as="h2" id="rooms-title">
                Find your{" "}<br />
                <em>kind of space.</em>
              </RevealHeading>
              <p className={styles.roomsIntro}>
                A room to yourself, or a little company.{" "}<br />
                Explore the sharing options below.
              </p>
            </div>
            <FacilitiesOrbit />
          </div>
          <div className={styles.roomCards} aria-label="Room sharing options" ref={cardsRef}>
            {rooms.map((room, index) => (
              <a
                key={room.sharing}
                className={styles.roomCard}
                style={{ "--card-index": index } as CSSProperties}
                data-room-option={room.sharing}
                href={roomWhatsAppUrl(room.sharing)}
                target="_blank"
                rel="noopener"
                aria-label={`Enquire about ${room.sharing} sharing`}
                aria-haspopup={enhanced ? "dialog" : undefined}
                aria-controls={enhanced ? "room-dialog" : undefined}
                onClick={(event) => openRoom(event, room)}
              >
                <span className={styles.roomCardLabel}>{room.label}</span>
                <span className={styles.roomCardNumber} aria-hidden="true">
                  {room.sharing}
                </span>
                <span className={styles.roomCardName}>{room.name}</span>
                <span className={styles.roomCardDescription}>{room.description}</span>
                <span className={styles.roomCardMedia} aria-hidden="true">
                  <img
                    src={room.image.src}
                    srcSet={srcSetFor(room.image.src, room.image.width)}
                    // The bed illustration is shown about 160-260px wide.
                    sizes="(min-width: 1024px) 260px, 200px"
                    alt={room.image.alt}
                    width={room.image.width}
                    height={room.image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className={styles.roomCardAction}>
                  Enquire
                  <span className={styles.roomCardActionArrow} aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>{" "}
      <dialog
        id="room-dialog"
        className={styles.roomDialog}
        aria-labelledby="room-dialog-title"
        aria-describedby="room-dialog-description"
        data-room={dialog.room}
        ref={dialogRef}
        onClose={onDialogClose}
        onClick={onDialogClick}
      >
        {dialogUsed && (
          <>
          <div className={styles.roomDialogTop}>
            <span className={styles.roomDialogEyebrow}>Your next room</span>
            <button
              type="button"
              className={styles.roomDialogClose}
              data-room-close=""
              aria-label="Close room enquiry"
              onClick={() => dialogRef.current?.close()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <h2 id="room-dialog-title">
            Enquiry about
            {" "}<br />
            <span>{dialog.title}</span>
          </h2>
          <p id="room-dialog-description">{dialog.description}</p>
          <ul className={styles.roomDialogFacilities} aria-label="Included in this room">
            {(dialog.studyTable ? [...DIALOG_FACILITIES, STUDY_TABLE] : DIALOG_FACILITIES).map((item) => (
              <li key={item.label}>
                <span className={styles.roomDialogFacilityIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">{item.icon}</svg>
                </span>
                {item.label}
              </li>
            ))}
          </ul>
          <p className={styles.roomDialogNote}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5.5M12 7.5v.01" />
            </svg>
            We’ll confirm the current rent, deposit and availability when you get in touch.
          </p>
          <div className={styles.roomDialogActions}>
            <a id="room-dialog-whatsapp" className={styles.roomDialogButton} href={dialog.href} target="_blank" rel="noopener">
              <svg viewBox="0 0 256 256" aria-hidden="true" className={styles.isFilled}>
                <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
              </svg>
              <span>Enquire on WhatsApp</span>
              <span aria-hidden="true">→</span>
            </a>
            <a className={styles.roomDialogButton} href={PHONE_HREF}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.isFilled}>
                <path d="M6.6 3.5h2.6l1.4 3.8-1.9 1.3a11 11 0 0 0 6.7 6.7l1.3-1.9 3.8 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
              </svg>
              <span>Call 88833 99299</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
          </>
        )}
      </dialog>
    </>
  );
}
