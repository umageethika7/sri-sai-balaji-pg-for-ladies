"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PHONE_HREF, WHATSAPP_GENERAL_URL, WHATSAPP_URL, visitWhatsAppUrl } from "@/lib/site";
import VisitSelect from "./VisitSelect";
import styles from "./VisitInvitation.module.css";

const ROOM_OPTIONS = [
  { value: "Not sure yet", label: "Help me choose" },
  { value: "1", label: "1 sharing" },
  { value: "2", label: "2 sharing" },
  { value: "3", label: "3 sharing" },
  { value: "4", label: "4 sharing" },
];
const TIMING_OPTIONS = [
  { value: "Still exploring", label: "Just exploring" },
  { value: "As soon as possible", label: "As soon as possible" },
  { value: "This month", label: "This month" },
  { value: "Next month", label: "Next month" },
];

const icon = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

const CalendarIcon = () =>
  icon(
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </>,
  );

export default function VisitInvitation() {
  // Nothing is chosen until the visitor picks; the placeholders prompt them.
  const [room, setRoom] = useState("");
  const [timing, setTiming] = useState("");
  const [showMissing, setShowMissing] = useState(false);
  const complete = Boolean(room && timing);
  // Before JavaScript runs, the button carries the general enquiry message.
  const [ready, setReady] = useState(false);
  const enquiryRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => setReady(true), []);

  return (
    <section id="visit" className={styles.visitSection} aria-labelledby="visit-title">
      <div className={styles.visitInner}>
        <div className="visit-intro">
          <p className={styles.visitEyebrow}>Visit Sri Sai Balaji</p>
          <h2 id="visit-title" className={styles.visitTitle}>
            <span className={styles.visitTitleLine}>
              A Better Stay
              <svg className={styles.visitSpark} viewBox="0 0 40 40" aria-hidden="true">
                <path d="M6 22 9 6M14 27 30 12M17 35 36 32" />
              </svg>
            </span>{" "}
            <span className={styles.visitTitleAccent}>
              Is Just a Visit{" "}
              <span className={styles.visitTitleAway}>
                Away.
                <svg viewBox="0 0 260 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 18C70 8 160 6 248 12" />
                  <path d="M128 32C170 24 214 22 256 26" />
                  <path d="M150 38C186 33 222 32 250 34" />
                </svg>
              </span>
            </span>
          </h2>
          <p className={styles.visitLead}>
            Photos only tell half the story. Step in, see your room for yourself and get a feel
            for everyday life here. Tell us what you’re looking for and when suits you, and
            we’ll keep a visit ready.
          </p>
          <a className={styles.visitPhone} href={PHONE_HREF}>
            <span className={styles.visitPhoneIcon}>
              {icon(<path d="M6.6 3.5h2.6l1.4 3.8-1.9 1.3a11 11 0 0 0 6.7 6.7l1.3-1.9 3.8 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />)}
            </span>
            <span>
              <small>Give us a call</small>
              <strong>88833 99299</strong>
            </span>
          </a>
        </div>

        <form
          id="enquiry-form"
          className={styles.visitForm}
          action={WHATSAPP_URL}
          method="get"
          target="_blank"
          onSubmit={(event) => {
            event.preventDefault();
            enquiryRef.current?.click();
          }}
        >
          <div className={styles.visitFormHeading}>
            <span className={styles.visitFormIcon}>
              <CalendarIcon />
            </span>
            <h3>Plan your visit</h3>
            <span className={styles.visitFormBadge}>On WhatsApp</span>
          </div>
          <VisitSelect
            id="visit-room"
            label="Your room preference"
            placeholder="Choose your preferred room"
            options={ROOM_OPTIONS}
            value={room}
            onChange={setRoom}
            invalid={showMissing && !room}
            icon={icon(
              <>
                <circle cx="9" cy="8" r="3.2" />
                <path d="M3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2M16 5.3a3 3 0 0 1 0 5.6M17.5 14.6c2 .6 3.2 2.3 3.5 4.9" />
              </>,
            )}
          />
          <VisitSelect
            id="visit-timing"
            label="When would you like to move?"
            placeholder="When are you planning to visit?"
            options={TIMING_OPTIONS}
            value={timing}
            onChange={setTiming}
            invalid={showMissing && !timing}
            icon={<CalendarIcon />}
          />
          <a
            id="enquiry-whatsapp"
            className={styles.visitWhatsapp}
            href={ready && complete ? visitWhatsAppUrl(room, timing) : WHATSAPP_GENERAL_URL}
            target="_blank"
            rel="noopener"
            ref={enquiryRef}
            aria-describedby={showMissing && !complete ? "visit-missing" : undefined}
            onClick={(event) => {
              // Ask for both choices first rather than sending an incomplete enquiry.
              if (ready && !complete) {
                event.preventDefault();
                setShowMissing(true);
              }
            }}
          >
            <svg viewBox="0 0 256 256" aria-hidden="true">
              <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
            </svg>
            <span>Message us on WhatsApp</span>
          </a>
          {showMissing && !complete ? (
            <p className={styles.visitMissing} id="visit-missing" role="alert">
              Please choose {!room && !timing ? "your room preference and when you plan to visit" : !room ? "your room preference" : "when you plan to visit"} first.
            </p>
          ) : (
            <p className={styles.visitNote}>We’ll confirm availability, rent and a visit time with you.</p>
          )}
          <noscript>
            <p className={styles.visitNote}>Please include your room preference and move-in plan in your message.</p>
          </noscript>
        </form>
      </div>
    </section>
  );
}
