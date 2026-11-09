import type { ReactNode } from "react";
import { nearbySearchUrl } from "@/lib/site";
import styles from "./NearbyPlaces.module.css";

const categories: { title: string; description: string; query: string; icon: ReactNode }[] = [
  {
    title: "Tech parks & offices",
    description: "Major IT hubs and workplaces nearby",
    query: "tech parks and IT offices",
    icon: <path d="M4 21V6.5L10 4v17M10 21V9l10 3v9M2.5 21h19M7 9v.01M7 12.5v.01M7 16v.01M13.5 13.5v.01M16.5 13.5v.01M13.5 17v.01M16.5 17v.01" />,
  },
  {
    title: "Colleges & institutes",
    description: "Educational institutions within easy reach",
    query: "colleges and educational institutions",
    icon: <path d="m12 4 10 5-10 5L2 9l10-5ZM6 11.2V16c2 2.4 10 2.4 12 0v-4.8M22 9v5.5" />,
  },
  {
    title: "Hospitals & healthcare",
    description: "Trusted hospitals and clinics around you",
    query: "hospitals and clinics",
    icon: <path d="M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9Z" />,
  },
  {
    title: "Supermarkets & food",
    description: "Grocery stores, restaurants and daily essentials",
    query: "supermarkets grocery stores and restaurants",
    icon: (
      <>
        <path d="M2.5 4h2.6l2.3 11h10.4l2-8H6.3" />
        <circle cx="9" cy="19" r="1.5" />
        <circle cx="17" cy="19" r="1.5" />
      </>
    ),
  },
];

const PinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.8" r="2.3" />
  </svg>
);

/** Around you: what's nearby, with each category opening a Google Maps search around the PG. */
export default function NearbyPlaces() {
  return (
    <section id="nearby" className={styles.nearbySection} aria-labelledby="nearby-title">
      <div className={styles.nearbyInner}>
        <div className="nearby-intro">
          <p className={styles.nearbyEyebrow}>Around you</p>
          <h2 id="nearby-title" className={styles.nearbyTitle}>
            Everything You Need
            {" "}<br />
            <span>
              Is Close By.
              <svg className={styles.nearbySpark} viewBox="0 0 40 40" aria-hidden="true">
                <path d="M6 22 9 6M14 27 30 12M17 35 36 32" />
              </svg>
            </span>
          </h2>
          <p className={styles.nearbyLead}>
            From tech hubs to hospitals, colleges to everyday essentials — explore the nearest
            places and enjoy a more convenient and connected stay.
          </p>
          {/* A pin, then a dashed route with a loop, ending in a paper plane. */}
          <svg className={styles.nearbyRoute} viewBox="0 0 720 150" aria-hidden="true">
            <ellipse className={styles.nearbyRouteShadow} cx="62" cy="108" rx="42" ry="10" />
            <path
              className={styles.nearbyRoutePin}
              d="M62 100s-22-21-22-38a22 22 0 0 1 44 0c0 17-22 38-22 38Z"
            />
            <circle className={styles.nearbyRoutePinDot} cx="62" cy="62" r="7" />
            <path
              className={styles.nearbyRoutePath}
              d="M110 92C200 40 300 30 370 70c40 23 55 52 30 62-30 12-46-24-10-42 50-25 110 18 170 12 50-5 95-32 125-60"
            />
            <path className={styles.nearbyRoutePlane} d="m640 20 72-14-30 66-14-26ZM668 46 712 6" />
          </svg>
        </div>

        <ul className={styles.nearbyList}>
          {categories.map((category) => (
            <li key={category.title} className={styles.nearbyCard}>
              <span className={styles.nearbyCardIcon}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {category.icon}
                </svg>
              </span>
              <div className={styles.nearbyCardText}>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <a
                className={styles.nearbyCardPin}
                href={nearbySearchUrl(category.query)}
                target="_blank"
                rel="noopener"
                aria-label={`Find ${category.title.toLowerCase()} near Sri Sai Balaji PG on Google Maps`}
              >
                <PinIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
