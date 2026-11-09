"use client";

import { useEffect, useRef, type RefObject } from "react";
import { sectionPath } from "@/lib/site";
import { EssentialTiles, FeatureRows, LifeCard, MealsAndKitchen, RoomTiles } from "./LifeCards";
import styles from "./AmenityChapters.module.css";

/** Backdrop colour for each chapter, blended as the arc moves between them. */
const COLOURS = [
  [242, 238, 251],
  [250, 239, 229],
  [233, 241, 250],
  [238, 243, 223],
  [231, 241, 241],
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

function useChapterArc(storyRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    const stage = story.querySelector<HTMLElement>(`.${styles.chapterStage}`)!;
    const panels = [...story.querySelectorAll<HTMLElement>(`.${styles.chapterPanel}`)];
    const counter = story.querySelector<HTMLElement>("[data-chapter-current]")!;
    const backgrounds = [...story.querySelectorAll<HTMLElement>(`.${styles.chapterBackdrop} > span`)];
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const compactViewport = matchMedia("(max-height: 620px)");
    let enabled = false;
    let frame = 0;
    let start = 0;
    let distance = 1;
    let stageHeight = 1;
    let radius = 1;
    let active = -1;
    let backgroundInterval = -1;
    let renderedProgress = -1;
    let renderedHeight = 0;
    let renderedWidth = 0;

    function restoreFlow() {
      story!.classList.remove("chapter-story--enhanced");
      story!.style.removeProperty("--chapter-travel");
      panels.forEach((panel) => {
        panel.removeAttribute("aria-hidden");
        panel.classList.remove("chapter-panel--current");
        ["transform", "opacity", "visibility"].forEach((property) =>
          panel.style.removeProperty(property),
        );
      });
      active = -1;
      renderedProgress = -1;
    }

    function render() {
      frame = 0;
      if (!enabled) return;
      const progress = clamp((scrollY - start) / distance);
      if (
        progress === renderedProgress &&
        stageHeight === renderedHeight &&
        innerWidth === renderedWidth
      )
        return;
      renderedProgress = progress;
      renderedHeight = stageHeight;
      renderedWidth = innerWidth;
      // One continuous arc follows the page, without pauses at chapter centres.
      const wheelPosition = progress * (panels.length - 1);
      const interval = Math.min(panels.length - 2, Math.floor(wheelPosition));
      const fraction = wheelPosition - interval;
      const current = Math.round(wheelPosition);

      panels.forEach((panel, index) => {
        const offset = index - wheelPosition;
        // Opacity keeps every chapter available to screen-reader navigation.
        if (Math.abs(offset) > 1) {
          panel.style.opacity = "0";
          return;
        }
        const angle = offset * 1.12;
        const y = Math.sin(angle) * radius;
        const x = (1 - Math.cos(angle)) * radius * 0.48;
        const rotation = offset * -8;
        const opacity = 1 - smoothstep(clamp((Math.abs(offset) - 0.52) / 0.39));
        panel.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation.toFixed(2)}deg)`;
        panel.style.opacity = opacity.toFixed(4);
      });
      if (backgroundInterval !== interval) {
        backgroundInterval = interval;
        backgrounds.forEach((layer, index) => {
          layer.style.backgroundColor = `rgb(${COLOURS[interval + index].join(",")})`;
        });
      }
      backgrounds[1].style.opacity = fraction.toFixed(4);

      if (current !== active) {
        active = current;
        panels.forEach((panel, index) => {
          panel.classList.toggle("chapter-panel--current", index === current);
        });
        counter.textContent = String(current + 1).padStart(2, "0");
      }
    }

    function requestRender() {
      if (enabled && !frame) frame = requestAnimationFrame(render);
    }

    function measure() {
      enabled = !reducedMotion.matches && !compactViewport.matches;
      if (!enabled) {
        cancelAnimationFrame(frame);
        frame = 0;
        restoreFlow();
        return;
      }
      story!.classList.add("chapter-story--enhanced");
      stageHeight = stage.clientHeight;
      // Mid-transition, neighbouring chapters sit about 1.04 radii apart; sizing the arc
      // to the content keeps them ~40px apart instead of leaving an empty band.
      const contentHeight = Math.max(
        ...panels.map((panel) => {
          const children = [...panel.children] as HTMLElement[];
          const top = Math.min(...children.map((child) => child.offsetTop));
          const bottom = Math.max(...children.map((child) => child.offsetTop + child.offsetHeight));
          return bottom - top;
        }),
      );
      radius = Math.min(stageHeight * (innerWidth < 700 ? 0.74 : 0.7), (contentHeight + 40) / 1.04);
      // Four transitions occupy 3.8 viewports; the fifth is the sticky canvas.
      story!.style.setProperty("--chapter-travel", `${stageHeight * 4.8}px`);
      const headerHeight = parseFloat(getComputedStyle(stage).top) || 0;
      start = scrollY + story!.getBoundingClientRect().top - headerHeight;
      distance = Math.max(1, story!.offsetHeight - stageHeight);
      render();
    }

    let disposed = false;
    // Scroll only supplies a position. Wheel, touch and keyboard stay native.
    addEventListener("scroll", requestRender, { passive: true });
    addEventListener("resize", measure, { passive: true });
    addEventListener("load", measure, { once: true });
    reducedMotion.addEventListener("change", measure);
    compactViewport.addEventListener("change", measure);
    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });
    measure();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      removeEventListener("scroll", requestRender);
      removeEventListener("resize", measure);
      removeEventListener("load", measure);
      reducedMotion.removeEventListener("change", measure);
      compactViewport.removeEventListener("change", measure);
    };
  }, [storyRef]);
}

export default function AmenityChapters() {
  const storyRef = useRef<HTMLElement>(null);
  useChapterArc(storyRef);

  return (
    <section id="life-here" className={styles.chapterStory} aria-labelledby="amenities-title" ref={storyRef}>
      <h2 id="amenities-title" className="sr-only">
        Facilities and life at Sri Sai Balaji PG
      </h2>
      <div className={styles.chapterStage}>
        <div className={styles.chapterBackdrop} aria-hidden="true">
          <span></span>
          <span></span>
        </div>
        <div className={styles.chapterChrome} aria-hidden="true">
          <span>THE EVERYDAY, TAKEN CARE OF</span>{" "}
          <span className={styles.chapterCounter}>
            <b data-chapter-current="">01</b>
            <span> / 05</span>
          </span>
        </div>{" "}
        <a className={styles.chapterSkip} href={sectionPath("gallery")}>
          Skip to the gallery
        </a>{" "}
        <div className={styles.chapterPanels}>
          <article className={`${styles.chapterPanel} chapter-panel--rooms`} data-chapter="Rooms & living">
            <div className="chapter-copy">
              <p className={styles.chapterCategory}>
                <span></span>ROOMS &amp; LIVING
              </p>{" "}
              <h3 className={styles.chapterTitle}>
                A room for{" "}<br />
                <em>your routine.</em>
              </h3>{" "}
              <p className={styles.chapterDescription}>
                Sleep well. Make yourself at home in a semi-furnished room, with 1, 2, 3 or 4
                sharing.
              </p>
            </div>{" "}
            <LifeCard label="Room features" variant="rooms">
              <RoomTiles
                items={[
                  { icon: "bed", title: "Bed & mattress", text: "Quality beds, ready for you to settle in." },
                  { icon: "desk", title: "Study table & chair", text: "Your own study corner in single & two sharing rooms." },
                  { icon: "wardrobe", title: "Space for your things", text: "A spacious wardrobe in your room." },
                  { icon: "water", title: "Attached washroom", text: "Western fittings. Hot water, 24/7." },
                ]}
              />
            </LifeCard>
          </article>{" "}
          <article className={`${styles.chapterPanel} ${styles.chapterPanelFood}`} data-chapter="Food & kitchen">
            <div className="chapter-copy">
              <p className={styles.chapterCategory}>
                <span></span>FOOD &amp; KITCHEN
              </p>{" "}
              <h3 className={styles.chapterTitle}>
                What’s for dinner?{" "}<br />
                <em>Already sorted.</em>
              </h3>{" "}
              <p className={styles.chapterDescription}>
                Three nutritious, home-style meals every day. And a shared self-cooking kitchen for
                the days you feel like cooking.
              </p>
            </div>{" "}
            <LifeCard label="At the table" variant="food">
              <MealsAndKitchen
                meals={[
                  { icon: "cup", name: "Breakfast" },
                  { icon: "cloche", name: "Lunch" },
                  { icon: "cutlery", name: "Dinner" },
                ]}
                rows={[
                  { icon: "pot", title: "Cook when you like", text: "Dedicated self-cooking kitchen" },
                  { icon: "people", title: "Eat together", text: "Spacious dining hall & shared fridge" },
                  { icon: "drop", title: "Refill, any time", text: "24/7 RO water, hot & cold" },
                ]}
              />
            </LifeCard>
          </article>{" "}
          <article className={`${styles.chapterPanel} ${styles.chapterPanelSafety}`} data-chapter="Safety & access">
            <div className="chapter-copy">
              <p className={styles.chapterCategory}>
                <span></span>SAFETY &amp; ACCESS
              </p>{" "}
              <h3 className={styles.chapterTitle}>
                Your hours.{" "}<br />
                <em>Our care.</em>
              </h3>{" "}
              <p className={styles.chapterDescription}>
                Early mornings and late shifts fit here. Come and go 24/7, with secure entry and
                people on site.
              </p>
            </div>{" "}
            <LifeCard label="Secure, around the clock" variant="safety">
              <FeatureRows
                numbered
                items={[
                  { icon: "fingerprint", title: "Biometric entry", text: "Smart access at the main entrance" },
                  { icon: "camera", title: "24/7 CCTV", text: "Entry, exits & common corridors" },
                  { icon: "shield", title: "Security on site", text: "A guard, round the clock" },
                  { icon: "person", title: "Resident female warden", text: "A familiar person to turn to" },
                ]}
              />
            </LifeCard>
          </article>{" "}
          <article
            className={`${styles.chapterPanel} ${styles.chapterPanelEssentials}`}
            data-chapter="Everyday essentials"
          >
            <div className="chapter-copy">
              <p className={styles.chapterCategory}>
                <span></span>EVERYDAY ESSENTIALS
              </p>{" "}
              <h3 className={styles.chapterTitle}>
                Less to manage.{" "}<br />
                <em>More time for you.</em>
              </h3>{" "}
              <p className={styles.chapterDescription}>
                From a clean room to a connected workday, the practical things are part of your
                stay.
              </p>
            </div>{" "}
            <LifeCard label="Part of your stay" variant="essentials">
              <EssentialTiles
                items={[
                  { icon: "broom", tag: "Daily", title: "Housekeeping", text: "Rooms & bathrooms cleaned every day" },
                  { icon: "wifi", tag: "Connected", title: "High-speed Wi-Fi", text: "Coverage across every floor and room" },
                  { icon: "battery", tag: "Backed up", title: "Power backup", text: "Lights, fans, Wi-Fi & common areas" },
                  { icon: "washer", tag: "Convenient", title: "Laundry & lift", text: "Automatic washers. Lift to every floor." },
                ]}
              />
            </LifeCard>
          </article>{" "}
          <article
            className={`${styles.chapterPanel} ${styles.chapterPanelTerrace}`}
            data-chapter="Terrace & lake view"
          >
            <div className="chapter-copy">
              <p className={styles.chapterCategory}>
                <span></span>TERRACE &amp; LAKE VIEW
              </p>{" "}
              <h3 className={styles.chapterTitle}>
                A little fresh air.{" "}<br />
                <em>A different view.</em>
              </h3>{" "}
              <p className={styles.chapterDescription}>
                Head upstairs, look out over the lake and take a moment for yourself after a busy
                day.
              </p>
            </div>{" "}
            <LifeCard label="Up on the terrace" variant="terrace">
              <FeatureRows
                items={[
                  { icon: "leaf", title: "Open air. Lake views.", text: "An open terrace to pause and unwind." },
                  { icon: "hanger", title: "The practical side, too.", text: "A dedicated clothes-drying area." },
                ]}
              />
            </LifeCard>
          </article>
        </div>{" "}
      </div>
    </section>
  );
}
