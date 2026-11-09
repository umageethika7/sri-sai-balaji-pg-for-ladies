"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { coverSizes, srcSetFor } from "@/lib/images";
import { galleryCategories, type GalleryCategory } from "@/lib/site";
import RevealHeading from "./RevealHeading";
import styles from "./Gallery.module.css";

/** Card frame widths: one column (about 90vw) until 899px, then two columns, capped at 607px. */
const CARD_SLOTS: [string | null, string][] = [
  ["(min-width: 1350px)", "607px"],
  ["(min-width: 899px)", "45vw"],
  [null, "90vw"],
];
/** The open photo fits inside the dialog (up to 1008px wide, 70px narrower than the screen on small screens). */
const MODAL_SIZES = "(min-width: 1100px) 1008px, calc(100vw - 70px)";

const ICONS: Record<GalleryCategory["icon"], ReactNode> = {
  bed: <path d="M3 18V7M3 13h18v5M21 18v-4a3 3 0 0 0-3-3H10v2M6.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
  people: (
    <path d="M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2M16 5a3 3 0 0 1 0 5.8M17.5 14.4c2 .6 3.2 2.3 3.5 5.1" />
  ),
  dining: <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7v2h3v9M17 3v18" />,
  terrace: <path d="M3 21h18M5 21v-7h14v7M9 21v-4h6v4M12 3v2M5.6 5.6 7 7M18.4 5.6 17 7M4 11h1.5M18.5 11H20M8 11a4 4 0 0 1 8 0" />,
  location: (
    <>
      <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </>
  ),
  building: <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5V21M2.5 21h19M8 8h3M8 12h3M8 16h3" />,
};

const Icon = ({ name }: { name: GalleryCategory["icon"] }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

function GalleryCard({ category, onOpen }: { category: GalleryCategory; onOpen: (opener: HTMLElement) => void }) {
  const cover = category.cover ?? category.photos[0];
  // Tall photos (the building) get a taller frame, so they fill the card edge to edge.
  const portrait = cover.height > cover.width;
  return (
    <article className={styles.galleryCard}>
      <div className={`${styles.galleryCardImage}${portrait ? ` ${styles.galleryCardImagePortrait}` : ""}`}>
        <img
          src={cover.src}
          srcSet={srcSetFor(cover.src, cover.width)}
          // Landscape frames are 16:10; tall frames are 470:555.
          sizes={coverSizes(CARD_SLOTS, cover.width / cover.height, portrait ? 470 / 555 : 1.6)}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
        />
        <span className={styles.galleryCardBadge}>
          <Icon name={category.icon} />
          {category.badge}
        </span>
      </div>
      <div className={styles.galleryCardInfo}>
        <span className={styles.galleryCardIcon}>
          <Icon name={category.icon} />
        </span>
        <div className={styles.galleryCardText}>
          <h3>{category.title}</h3>
          <p>{category.description}</p>
        </div>
        <button
          type="button"
          className={styles.galleryCardView}
          aria-label={`View photos: ${category.title} (${category.photos.length} ${category.photos.length === 1 ? "photo" : "photos"})`}
          onClick={(event) => onOpen(event.currentTarget)}
        >
          <span>View Photos</span>
          <span className={styles.galleryCardArrow} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m9.5 6 6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
    </article>
  );
}

/** Gallery: a two-column grid of photo cards; "View Photos" opens that category in a lightbox. */
export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const savedStyleRef = useRef({ overflow: "", paddingRight: "" });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [view, setView] = useState<{ category: GalleryCategory; index: number } | null>(null);

  const photos = view?.category.photos ?? [];
  const photo = view ? photos[view.index] : null;
  const many = photos.length > 1;
  const step = (delta: number) =>
    setView((current) =>
      current ? { ...current, index: (current.index + delta + current.category.photos.length) % current.category.photos.length } : current,
    );

  function open(category: GalleryCategory, opener: HTMLElement) {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") return;
    openerRef.current = opener;
    setView({ category, index: 0 });
    // Lock page scrolling without the page shifting as the scrollbar disappears.
    const body = document.body;
    savedStyleRef.current = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = innerWidth - document.documentElement.clientWidth;
    if (scrollbar > 0) body.style.paddingRight = `${(parseFloat(getComputedStyle(body).paddingRight) || 0) + scrollbar}px`;
    body.style.overflow = "hidden";
    dialog.showModal();
  }

  function onClose() {
    document.body.style.overflow = savedStyleRef.current.overflow;
    document.body.style.paddingRight = savedStyleRef.current.paddingRight;
    touchStartRef.current = null;
    openerRef.current?.focus({ preventScroll: true });
  }

  // Clicks on the backdrop land on the <dialog> itself, outside its box.
  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!many) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  return (
    <>
      <section id="gallery" className={styles.gallerySection} aria-labelledby="gallery-title">
        <div className={styles.galleryInner}>
          <div className={styles.galleryHeader}>
            <p className={styles.galleryEyebrow}>Inside the PG</p>
            <RevealHeading as="h2" id="gallery-title">
              Take a look <em>around.</em>
            </RevealHeading>
            <p className={styles.galleryLead}>
              A closer look at our rooms, common areas and surroundings. Explore the space to see the full view.
            </p>
          </div>
          <div className={styles.galleryGrid}>
            {galleryCategories.map((category) => (
              <GalleryCard key={category.id} category={category} onOpen={(opener) => open(category, opener)} />
            ))}
          </div>
        </div>
      </section>

      <dialog
        className={styles.galleryModal}
        aria-labelledby="gallery-modal-title"
        ref={dialogRef}
        onClose={onClose}
        onClick={onDialogClick}
        onKeyDown={onKeyDown}
      >
        <div className={styles.galleryModalTop}>
          <div>
            <p className={styles.galleryModalTitle} id="gallery-modal-title">
              {view?.category.title}
            </p>
            {many && (
              <p className={styles.galleryModalCount} aria-live="polite">
                {(view?.index ?? 0) + 1} / {photos.length}
              </p>
            )}
          </div>
          <button type="button" className={styles.galleryModalButton} aria-label="Close photos" onClick={() => dialogRef.current?.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div
          className={styles.galleryModalStage}
          onTouchStart={(event) => {
            touchStartRef.current =
              event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartRef.current;
            touchStartRef.current = null;
            if (!start || !many || event.changedTouches.length !== 1) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
          }}
        >
          {photo && (
            <img
              key={photo.src}
              src={photo.src}
              srcSet={srcSetFor(photo.src, photo.width)}
              sizes={MODAL_SIZES}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
            />
          )}
          {many && (
            <>
              <button type="button" className={`${styles.galleryModalButton} ${styles.galleryModalPrev}`} aria-label="Previous photo" onClick={() => step(-1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m14.5 6-6 6 6 6" />
                </svg>
              </button>
              <button type="button" className={`${styles.galleryModalButton} ${styles.galleryModalNext}`} aria-label="Next photo" onClick={() => step(1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9.5 6 6 6-6 6" />
                </svg>
              </button>
            </>
          )}
        </div>
        {many && (
          <div className={styles.galleryModalThumbs}>
            {photos.map((item, index) => (
              <button
                type="button"
                key={item.src}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === view?.index}
                onClick={() => setView((current) => (current ? { ...current, index } : current))}
              >
                <img
                  src={item.src}
                  srcSet={srcSetFor(item.src, item.width)}
                  sizes={coverSizes([[null, "72px"]], item.width / item.height, 72 / 52)}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
