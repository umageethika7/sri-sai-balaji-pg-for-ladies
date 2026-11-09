"use client";

import { useEffect, useRef } from "react";

/**
 * Watches the heading it is placed in: letters rise in once 45% of it is
 * visible below the header, and reset once it is fully off screen so the
 * reveal replays. It renders only a hidden, empty marker and takes no
 * children, so the heading's text is rendered (and split) where it is written.
 */
export default function RevealWatcher() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const heading = markerRef.current?.parentElement;
    if (!heading) return;
    const headerHeight = document.querySelector<HTMLElement>("header")?.offsetHeight ?? 0;
    let frame = 0;
    const reveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          const bounds = heading.getBoundingClientRect();
          if (bounds.bottom <= headerHeight || bounds.top >= innerHeight - 35) return;
          heading.classList.add("is-revealed");
        });
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reset only once fully outside, avoiding flicker at the reveal threshold.
        if (!entry.isIntersecting) heading.classList.remove("is-revealed");
        else if (entry.intersectionRatio >= 0.45) reveal();
      },
      { threshold: [0, 0.45], rootMargin: `-${headerHeight}px 0px -35px 0px` },
    );
    observer.observe(heading);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <span ref={markerRef} hidden aria-hidden="true" />;
}
