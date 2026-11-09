import type { CSSProperties } from "react";
import { MAPS_URL, sectionPath } from "@/lib/site";
import HeroSlideshow from "./HeroSlideshow";
import styles from "./Hero.module.css";

const rise = (order: number) => ({ "--rise": order }) as CSSProperties;

export default function Hero() {
  return (
    <section className={styles.homeHero} id="home" aria-labelledby="hero-title">
      <div className={styles.homeHeroCopy}>
        <p className={`${styles.homeHeroLocation} ${styles.heroRise}`} style={rise(0)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z"
            />
          </svg>
          BTM 2ND STAGE <span aria-hidden="true">•</span> BENGALURU
        </p>
        <h1 id="hero-title" className={styles.heroRise} style={rise(1)}>
          <span className={styles.homeHeroTitleLine}>Sri Sai Balaji</span>{" "}
          <span className={styles.homeHeroTitleLine}>Luxury PG</span>{" "}
          <span className={styles.homeHeroTitleAccent}>
            For Ladies
            {/* The location is shown just above as the eyebrow; it is repeated here so the main heading names it too. */}
            <span className="sr-only"> in BTM 2nd Stage, Bengaluru</span>.
          </span>
        </h1>
        <p className={`${styles.homeHeroLead} ${styles.heroRise}`} style={rise(2)}>
          A safe, comfortable and homely place designed for your studies, work and dreams.
        </p>
        <div className={`${styles.homeHeroActions} ${styles.heroRise}`} style={rise(3)}>
          <a className={styles.homeHeroExplore} href={sectionPath("rooms")}>
            Take a look inside
          </a>
          <a className={styles.homeHeroDirections} href={MAPS_URL} target="_blank" rel="noopener">
            Get directions <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* The photo is the largest thing on screen (Largest Contentful Paint), so it shows at once instead of rising in. */}
      <div className={styles.homeHeroMedia}>
        <svg className={styles.homeHeroOutline} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M13 -2C3 11 -3 30 -1 48C1 66 7 82 19 93C33 104 64 104 102 96" />
        </svg>
        <div className={styles.homeHeroPhoto}>
          <HeroSlideshow />
        </div>
      </div>

      <svg className={styles.homeHeroWave} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.homeHeroWaveBack} d="M0 70C220 30 420 104 700 86S1180 26 1440 40V120H0Z" />
        <path className={styles.homeHeroWaveFront} d="M0 96C260 70 520 118 820 104S1240 70 1440 84V120H0Z" />
      </svg>

      <svg className={styles.homeHeroLeaves} viewBox="0 0 160 200" aria-hidden="true">
        <path d="M64 196C58 150 40 110 8 84c34 6 58 40 56 112Z" />
        <path d="M70 196c-2-56 10-104 44-136 4 44-14 96-44 136Z" />
        <path d="M76 196c14-40 40-62 78-68-14 34-42 58-78 68Z" />
        <path d="M66 196C48 168 22 154-6 152c14 26 40 40 72 44Z" />
      </svg>

      {/* Organic photo shape, sized to the photo box. */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.homeHeroDefs}>
        <clipPath id="hero-blob" clipPathUnits="objectBoundingBox">
          <path d="M0.16 0C0.05 0.12 0 0.3 0.02 0.48C0.04 0.66 0.1 0.8 0.22 0.91C0.38 1 0.68 0.99 1 0.93V0Z" />
        </clipPath>
      </svg>
    </section>
  );
}
