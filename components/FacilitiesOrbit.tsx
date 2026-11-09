"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { facilities } from "./facilities";
import styles from "./FacilitiesOrbit.module.css";

const COUNT = facilities.length;
/** Resting spots are 45° apart on the arc: -2 is the left end, 0 the top, 2 the right end. */
const SLOT_DEG = 45;
const mod = (value: number, base: number) => ((value % base) + base) % base;
/** Attached western washroom is shown first, and again after every spin. */
const DEFAULT_TURN = 1;
const SPIN_MS = 1600;

/**
 * Four facilities on a dotted arc, all visible. The selected one sits at the
 * top, its neighbours on either side and the fourth at one end. Choosing an
 * icon, an arrow or a dot turns the arc the shortest way, so the chosen
 * facility glides along the curve to the centre. Each time the section scrolls
 * into view, the icons make one clockwise turn and settle on the default.
 */
export default function FacilitiesOrbit() {
  // Unbounded turn count, plus the direction of the last move.
  const [turn, setTurn] = useState(DEFAULT_TURN);
  const [direction, setDirection] = useState(1);
  const active = mod(turn, COUNT);
  const rootRef = useRef<HTMLDivElement>(null);

  const move = (delta: number) => {
    if (!delta) return;
    setDirection(Math.sign(delta));
    setTurn((value) => value + delta);
  };
  const select = (index: number) => move(mod(index - active + COUNT / 2, COUNT) - COUNT / 2);

  // On every arrival (scrolling down or up), reset to the default and spin once clockwise.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          inView = false;
          return;
        }
        if (inView) return;
        inView = true;
        root.classList.add("is-visible");
        setDirection(1);
        setTurn(DEFAULT_TURN);
        if (reducedMotion.matches) return;
        // Restart the spin even if the previous one is still running.
        root.classList.remove("is-spinning");
        void root.offsetWidth;
        root.classList.add("is-spinning");
        clearTimeout(timer);
        timer = window.setTimeout(() => root.classList.remove("is-spinning"), SPIN_MS);
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={styles.facilitiesOrbit} ref={rootRef} role="group" aria-label="Included in every room">
      <div className={styles.facilitiesStage}>
        <svg className={styles.facilitiesArc} viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
          {/* Upper part of an ellipse (centre 300,215; radii 250×165). */}
          <path d="M73.4 284.7A250 165 0 1 1 526.6 284.7" />
          <circle cx="73.4" cy="284.7" r="7" />
          <circle cx="526.6" cy="284.7" r="7" />
        </svg>
        {facilities.map((facility, index) => {
          // Moving forwards the free end is on the right, moving back it is on the left,
          // so changing direction never forces an icon to wrap around.
          const distance = index - turn;
          const slot = direction > 0 ? mod(distance + 2, COUNT) - 2 : mod(distance + 1, COUNT) - 1;
          // The lap changes only when an icon wraps to the other side; the new key
          // remounts it in place (it fades in there) instead of sweeping across the arc.
          const lap = (distance - slot) / COUNT;
          return (
            <button
              key={`${facility.title}:${lap}`}
              type="button"
              className={styles.facilitiesIcon}
              style={{ "--angle": `${-90 + slot * SLOT_DEG}deg` } as CSSProperties}
              aria-label={facility.title}
              aria-pressed={index === active}
              onClick={() => select(index)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {facility.icon}
              </svg>
            </button>
          );
        })}
        <span className={styles.facilitiesPointer} aria-hidden="true" />
      </div>

      <div className={styles.facilitiesCard}>
        <button type="button" className={styles.facilitiesArrow} aria-label="Previous facility" onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m14.5 6-6 6 6 6" />
          </svg>
        </button>
        {/* Every entry shares one grid cell, so the card keeps its height as the text changes. */}
        <div className={styles.facilitiesCopy} aria-live="polite">
          {facilities.map((facility, index) => (
            <div
              key={facility.title}
              className={styles.facilitiesEntry}
              data-active={index === active}
              aria-hidden={index !== active}
            >
              <p className={styles.facilitiesTitle}>{facility.title}</p>
              <p className={styles.facilitiesText}>{facility.description}</p>
            </div>
          ))}
        </div>
        <button type="button" className={styles.facilitiesArrow} aria-label="Next facility" onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9.5 6 6 6-6 6" />
          </svg>
        </button>
        <div className={styles.facilitiesDots}>
          {facilities.map((facility, index) => (
            <button
              key={facility.title}
              type="button"
              aria-label={`Show ${facility.title}`}
              aria-current={index === active}
              onClick={() => select(index)}
            />
          ))}
        </div>
      </div>
      <p className={styles.facilitiesCaption}>Every room, every comfort</p>
    </div>
  );
}
