"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BuildingOffice2Icon } from "@heroicons/react/24/outline";
import { sectionPath } from "@/lib/site";
import styles from "./SiteHeader.module.css";

const navLinks = [
  { id: "rooms", label: "Rooms" },
  { id: "life-here", label: "Life here" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
  { id: "nearby", label: "Nearby" },
  { id: "faqs", label: "FAQs" },
  { id: "visit", label: "Contact Us" },
] as const;

/** Links in the mobile drawer. */
const menuLinks = [
  { id: "rooms", title: "Rooms" },
  { id: "life-here", title: "Life Here" },
  { id: "gallery", title: "Gallery" },
  { id: "location", title: "Location" },
  { id: "nearby", title: "Nearby" },
  { id: "faqs", title: "FAQs" },
  { id: "visit", title: "Contact" },
] as const;

/**
 * The section currently being read: the last listed section whose top has passed
 * a line a third of the way down the screen (below the header). Nothing is
 * current above the first section or once the last one has scrolled past.
 */
function findCurrentSection(headerHeight: number, links: readonly { id: string }[]) {
  const line = headerHeight + (innerHeight - headerHeight) / 3;
  let current: string | null = null;
  for (const { id } of links) {
    const section = document.getElementById(id);
    if (!section) continue;
    const bounds = section.getBoundingClientRect();
    if (bounds.top > line) break;
    current = bounds.bottom > line || id !== links[links.length - 1].id ? id : null;
  }
  return current;
}

export default function SiteHeader() {
  const wordmarkRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const callRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [menuCurrent, setMenuCurrent] = useState<string | null>(null);

  // Highlight the link for the section on screen, updating as the page scrolls.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header")!;
    let frame = 0;
    const update = () => {
      frame = 0;
      setCurrent(findCurrentSection(header.offsetHeight, navLinks));
      setMenuCurrent(findCurrentSection(header.offsetHeight, menuLinks));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const wordmark = wordmarkRef.current!;
    const menuButton = buttonRef.current!;
    const menu = menuRef.current!;
    const panel = panelRef.current!;
    const backdrop = backdropRef.current!;
    const call = callRef.current!;
    const closeButton = closeRef.current!;
    const main = document.querySelector("main")!;
    const footer = document.querySelector("footer")!;
    const chat = document.getElementById("whatsapp-chat")!;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width:900px)");

    let menuOpen = false;
    let previousOverflow = "";
    let menuAnimations: Animation[] = [];
    const cancelAnimations = () => {
      menuAnimations.forEach((animation) => animation.cancel());
      menuAnimations = [];
    };

    function setMenu(open: boolean, restoreFocus = false) {
      if (open === menuOpen) return;
      menuOpen = open;
      cancelAnimations();
      menuButton.setAttribute("aria-expanded", String(open));
      main.inert = open;
      footer.inert = open;
      chat.inert = open;
      menu.inert = !open;
      document.body.classList.toggle("menu-open", open);
      if (open) {
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        menu.hidden = false;
        closeButton.focus({ preventScroll: true });
        // The drawer covers the header too, so its wordmark and toggle sit behind the overlay.
        wordmark.inert = true;
        menuButton.inert = true;
      } else {
        document.body.style.overflow = previousOverflow;
        wordmark.inert = false;
        menuButton.inert = false;
        if (restoreFocus) menuButton.focus({ preventScroll: true });
      }
      if (reducedMotion.matches) {
        menu.hidden = !open;
        return;
      }
      // The drawer slides in from the left, the overlay fades in and the Contact Us bar rises.
      const timing: KeyframeAnimationOptions = {
        duration: open ? 420 : 260,
        easing: "cubic-bezier(.22,.7,.25,1)",
        fill: "both",
      };
      const play = (element: Element, keyframes: Keyframe[]) =>
        element.animate(open ? keyframes : [...keyframes].reverse(), timing);
      menuAnimations = [
        play(panel, [{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }]),
        play(backdrop, [{ opacity: 0 }, { opacity: 1 }]),
        play(call, [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }]),
      ];
      menuAnimations[0].onfinish = () => {
        cancelAnimations();
        if (!menuOpen) menu.hidden = true;
      };
    }

    const toggleMenu = () => setMenu(!menuOpen);
    const closeMenu = () => setMenu(false);
    const closeAndReturn = () => setMenu(false, true);
    const menuAnchors = [...menu.querySelectorAll("a")];

    function onKeydown(event: KeyboardEvent) {
      if (!menuOpen) return;
      if (event.key === "Escape") {
        setMenu(false, true);
        return;
      }
      if (event.key === "Tab") {
        // Keep focus inside the open drawer: its close button, links and the Contact Us bar.
        const controls: HTMLElement[] = [closeButton, ...menuAnchors];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    const onDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenu(false);
    };
    // Reduced motion skips the animation, so the menu visibility follows the state directly.
    const onMotionChange = () => {
      if (reducedMotion.matches) {
        cancelAnimations();
        menu.hidden = !menuOpen;
      }
    };

    menuButton.addEventListener("click", toggleMenu);
    closeButton.addEventListener("click", closeAndReturn);
    backdrop.addEventListener("click", closeAndReturn);
    menuAnchors.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", onKeydown);
    desktop.addEventListener("change", onDesktopChange);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimations();
      // Never leave the page locked: undo the open-menu state if the header unmounts or hot-reloads while open.
      if (menuOpen) {
        document.body.style.overflow = previousOverflow;
        document.body.classList.remove("menu-open");
        main.inert = false;
        footer.inert = false;
        chat.inert = false;
        wordmark.inert = false;
        menuButton.inert = false;
      }
      menuButton.removeEventListener("click", toggleMenu);
      closeButton.removeEventListener("click", closeAndReturn);
      backdrop.removeEventListener("click", closeAndReturn);
      menuAnchors.forEach((link) => link.removeEventListener("click", closeMenu));
      document.removeEventListener("keydown", onKeydown);
      desktop.removeEventListener("change", onDesktopChange);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <header className={styles.siteHeader}>
      <a
        className={styles.wordmark}
        href={sectionPath("home")}
        aria-label="Sri Sai Balaji Luxury PG for Ladies, home"
        ref={wordmarkRef}
      >
        <span className={styles.logo}>
          <BuildingOffice2Icon className={styles.logoIcon} aria-hidden="true" />
        </span>
        <span className={styles.brandText}>
          <span className={styles.brandName}>
            Sri Sai <em>Balaji</em>
          </span>{" "}
          <span className={styles.brandSub}>LUXURY PG FOR LADIES</span>
        </span>
      </a>{" "}
      <nav className={styles.desktopNav} aria-label="Main navigation">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={sectionPath(link.id)}
            aria-current={current === link.id ? "location" : undefined}
            onClick={() => setCurrent(link.id)}
          >
            {link.label}
          </a>
        ))}
      </nav>{" "}
      <a href={sectionPath("visit")} className={styles.headerContact}>
        Plan a visit <span aria-hidden="true">→</span>
      </a>{" "}
      <button
        className={styles.menuToggle}
        aria-expanded="false"
        aria-controls="mobile-menu"
        aria-label="Open navigation"
        ref={buttonRef}
      >
        <i aria-hidden="true">
          <b></b>
          <b></b>
          <b></b>
        </i>
      </button>{" "}
      {/* Mobile drawer: slides in from the left over a grey overlay, with a Contact Us bar along the bottom. */}
      <div id="mobile-menu" className={styles.mobileMenu} hidden ref={menuRef}>
        <div className={styles.menuBackdrop} aria-hidden="true" ref={backdropRef}></div>
        <nav className={styles.menuPanel} aria-label="Mobile navigation" ref={panelRef}>
          <div className={styles.menuHead}>
            <span className={styles.menuBrand}>
              <BuildingOffice2Icon className={styles.menuBrandIcon} aria-hidden="true" />
              <span className={styles.menuBrandText}>
                <span className={styles.menuBrandName}>
                  Sri Sai <em>Balaji</em>
                </span>{" "}
                <span className={styles.menuBrandSub}>LUXURY PG FOR LADIES</span>
              </span>
            </span>
            <button type="button" className={styles.menuClose} aria-label="Close navigation" ref={closeRef}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className={styles.menuDestinations}>
            {menuLinks.map((link, order) => (
              <a
                key={link.id}
                className={styles.menuLink}
                href={sectionPath(link.id)}
                aria-current={menuCurrent === link.id ? "location" : undefined}
                style={{ "--nav-order": order } as CSSProperties}
              >
                {link.title}
              </a>
            ))}
          </div>
        </nav>
        <a className={styles.menuCall} href={sectionPath("visit")} ref={callRef}>
          Contact Us
        </a>
      </div>
    </header>
  );
}
