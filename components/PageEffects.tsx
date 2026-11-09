"use client";

import { useEffect } from "react";

/**
 * Page-wide motion: the branded entrance and the header's scrolled state.
 * Renders nothing. Heading reveals live in RevealHeading.
 */
export default function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector<HTMLElement>("header")!;
    const timers: number[] = [];
    let disposed = false;

    // The branded entrance clears, then `intro-ready` lets the hero rise into place.
    const introPending = root.classList.contains("intro-loading");
    let entranceFinished = false;
    function finishEntrance() {
      if (entranceFinished || disposed) return;
      entranceFinished = true;
      const hasEntrance = introPending && !reducedMotion.matches && scrollY < 80;
      root.classList.remove("intro-loading");
      const revealHero = () => body.classList.add("intro-ready");
      if (hasEntrance) timers.push(window.setTimeout(revealHero, 300));
      else revealHero();
    }
    const onEntranceScroll = () => {
      if (scrollY > 80) finishEntrance();
    };
    if (introPending) {
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => timers.push(window.setTimeout(resolve, 250))),
      ]).then(() => timers.push(window.setTimeout(finishEntrance, 250)));
      // Kept short (about 0.6 s) so the hero photo, the page's largest content, appears quickly.
      timers.push(window.setTimeout(finishEntrance, 650));
      addEventListener("scroll", onEntranceScroll, { passive: true });
    } else finishEntrance();

    function syncMotion() {
      body.classList.toggle("motion-ready", !reducedMotion.matches);
    }
    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);

    // Hide the floating WhatsApp button while the footer is on screen.
    const chat = document.getElementById("whatsapp-chat");
    const footer = document.querySelector("footer");
    const footerObserver = new IntersectionObserver(([entry]) =>
      chat?.classList.toggle("is-hidden", entry.isIntersecting),
    );
    if (footer) footerObserver.observe(footer);

    let scrollFrame = 0;
    function renderScroll() {
      scrollFrame = 0;
      header.classList.toggle("is-scrolled", scrollY > 12);
    }
    function scheduleScroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(renderScroll);
    }
    addEventListener("scroll", scheduleScroll, { passive: true });
    addEventListener("resize", scheduleScroll, { passive: true });
    renderScroll();

    return () => {
      disposed = true;
      timers.forEach((timer) => clearTimeout(timer));
      cancelAnimationFrame(scrollFrame);
      footerObserver.disconnect();
      removeEventListener("scroll", onEntranceScroll);
      removeEventListener("scroll", scheduleScroll);
      removeEventListener("resize", scheduleScroll);
      reducedMotion.removeEventListener("change", syncMotion);
    };
  }, []);

  return null;
}
