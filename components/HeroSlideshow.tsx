"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { coverSizes, srcSetFor } from "@/lib/images";
import styles from "./HeroSlideshow.module.css";

type Slide = { src: string; alt: string; width: number; height: number; position?: string };

/** Hero photos in order: the default room, then single, double, triple and four sharing. */
const SLIDES: Slide[] = [
  {
    src: "/assets/photos/single-sharing-room-study-table-btm-ladies-pg.webp",
    alt: "A bright room with a bed, lavender bedding, a study desk and a window",
    width: 1448,
    height: 1086,
    position: "55% center",
  },
  {
    src: "/assets/photos/single-sharing-room-wardrobe-btm-ladies-pg.webp",
    alt: "Single sharing room with a bed, a large wardrobe and a mirror",
    width: 1447,
    height: 1087,
  },
  {
    src: "/assets/photos/two-sharing-room-btm-ladies-pg.webp",
    alt: "Double sharing room with two beds and lavender curtains",
    width: 1600,
    height: 893,
  },
  {
    src: "/assets/photos/three-sharing-room-btm-ladies-pg.webp",
    alt: "Triple sharing room with three beds and a wardrobe",
    width: 1600,
    height: 782,
  },
  {
    // A 1600px WebP copy of the original 2.6 MB PNG (kept in design/unused-photos/hero-slide-5.webp).
    src: "/assets/photos/four-sharing-room-btm-ladies-pg.webp",
    alt: "Four sharing room with four beds and a wardrobe",
    width: 1600,
    height: 607,
  },
];

/** Each photo stays for 2 seconds, then the next slides in from the right. */
const HOLD_MS = 2000;
const SLIDE_MS = 800;

/**
 * Width each photo is shown at: on phones the frame is about 94vw wide and slightly taller than
 * wide; from 900px it is 52vw wide and 784px tall, so wide photos are cropped from a larger size.
 */
const slideSizes = ({ width, height }: Slide) =>
  `(min-width: 900px) max(52vw, ${Math.round((784 * width) / height)}px), ${coverSizes([[null, "94vw"]], width / height, 0.92)}`;

/**
 * The hero photo, cycling right to left through the rooms. A copy of the first
 * photo follows the last, so the loop always moves the same way: once the copy
 * has slid in, the strip snaps back to the real first photo without animating.
 */
export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState(false);
  // Only the first photo loads with the page; the rest follow once the page has loaded, so they
  // do not compete with the first photo (the page's largest content) for bandwidth.
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    const start = () => setLoadRest(true);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!loadRest || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (index === SLIDES.length) {
      // On the copy of the first photo: snap back once its slide has finished.
      const timer = window.setTimeout(() => {
        setSliding(false);
        setIndex(0);
      }, SLIDE_MS);
      return () => clearTimeout(timer);
    }
    const timer = window.setTimeout(
      () => {
        setSliding(true);
        setIndex((value) => value + 1);
      },
      HOLD_MS + (sliding ? SLIDE_MS : 0),
    );
    return () => clearTimeout(timer);
  }, [index, sliding, loadRest]);

  const current = index % SLIDES.length;

  return (
    <div
      className={styles.homeHeroTrack}
      data-sliding={sliding || undefined}
      style={{ "--slide": index, "--slide-ms": `${SLIDE_MS}ms` } as CSSProperties}
    >
      {[...SLIDES, SLIDES[0]].map((slide, slot) => {
        const isCopy = slot === SLIDES.length;
        // The first photo and its copy at the end of the strip share one download.
        const load = slot === 0 || isCopy || loadRest;
        return (
          <div className={styles.homeHeroSlide} key={slot} aria-hidden={isCopy || slot !== current || undefined}>
            <img
              src={load ? slide.src : undefined}
              srcSet={load ? srcSetFor(slide.src, slide.width) : undefined}
              sizes={slideSizes(slide)}
              alt={isCopy ? "" : slide.alt}
              width={slide.width}
              height={slide.height}
              fetchPriority={slot === 0 ? "high" : "low"}
              decoding="async"
              style={slide.position ? { objectPosition: slide.position } : undefined}
            />
          </div>
        );
      })}
    </div>
  );
}
