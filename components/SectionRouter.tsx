"use client";

import { useEffect } from "react";
import { SECTIONS, sectionPath, type SectionId } from "@/lib/site";

type RouteId = SectionId | "home";
const ROUTES: RouteId[] = ["home", ...SECTIONS.map(({ id }) => id)];

/** The section a path points at: "/" is the hero, "/faqs" (any letter case) is FAQs. */
function routeFor(pathname: string): RouteId | null {
  const slug = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!slug) return "home";
  return ROUTES.find((id) => id === slug) ?? null;
}

/** The section being read: the last one whose top has passed a line a third of the way down, below the header. */
function currentRoute(): RouteId {
  if (scrollY < 10) return "home";
  const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
  const line = headerHeight + (innerHeight - headerHeight) / 3;
  let current: RouteId = "home";
  for (const id of ROUTES) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= line) current = id;
  }
  return current;
}

/**
 * Gives each section its own address on the one-page site:
 * - the address bar follows the section on screen (/, /rooms, /faqs…), without adding history entries;
 * - links to a section path scroll smoothly to it and add one history entry, so Back returns;
 * - opening /faqs directly (or going Back/Forward) scrolls to that section.
 * Renders nothing.
 */
export default function SectionRouter() {
  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let lockedUntilScrollEnds = false;
    let unlockTimer = 0;
    let frame = 0;

    const scrollToRoute = (id: RouteId, smooth: boolean) => {
      const behavior: ScrollBehavior = smooth && !reducedMotion.matches ? "smooth" : "instant";
      if (id === "home") scrollTo({ top: 0, behavior });
      else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
    };

    // While a link's smooth scroll runs, keep the address on its target instead of every section passed.
    const lockDuringScroll = () => {
      lockedUntilScrollEnds = true;
      clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => (lockedUntilScrollEnds = false), 1500);
    };
    const onScrollEnd = () => {
      lockedUntilScrollEnds = false;
      clearTimeout(unlockTimer);
    };

    const syncAddress = () => {
      frame = 0;
      if (lockedUntilScrollEnds) return;
      const path = sectionPath(currentRoute());
      if (location.pathname !== path) history.replaceState(history.state, "", path + location.search);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(syncAddress);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.hash) return;
      const id = routeFor(url.pathname);
      if (!id) return;
      event.preventDefault();
      const path = sectionPath(id);
      if (location.pathname !== path) history.pushState(history.state, "", path + location.search);
      lockDuringScroll();
      scrollToRoute(id, true);
    };

    const onPopState = () => {
      const id = routeFor(location.pathname);
      if (!id) return;
      lockDuringScroll();
      scrollToRoute(id, true);
    };

    // Opened at /faqs (or reloaded there): start at that section, and again once images have
    // settled the layout, unless the visitor has already started scrolling.
    const initial = routeFor(location.pathname);
    if (initial && initial !== "home") {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      lockDuringScroll();
      scrollToRoute(initial, false);
      let userScrolled = false;
      const markUserScroll = () => (userScrolled = true);
      addEventListener("wheel", markUserScroll, { passive: true, once: true });
      addEventListener("touchmove", markUserScroll, { passive: true, once: true });
      addEventListener("keydown", markUserScroll, { once: true });
      const settle = () => {
        if (!userScrolled) scrollToRoute(initial, false);
      };
      if (document.readyState === "complete") requestAnimationFrame(settle);
      else addEventListener("load", settle, { once: true });
    }
    // Normalise the spelling, e.g. /FAQs becomes /faqs.
    if (initial && location.pathname !== sectionPath(initial)) {
      history.replaceState(history.state, "", sectionPath(initial) + location.search);
    }

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scrollend", onScrollEnd);
    addEventListener("popstate", onPopState);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(unlockTimer);
      removeEventListener("scroll", onScroll);
      removeEventListener("scrollend", onScrollEnd);
      removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
