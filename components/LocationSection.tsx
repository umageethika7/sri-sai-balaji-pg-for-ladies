import RevealHeading from "./RevealHeading";
import { DIRECTIONS_URL } from "@/lib/site";
import LocationMap from "./LocationMap";
import styles from "./LocationSection.module.css";

export default function LocationSection() {
  return (
    <section id="location" className={`${styles.localArea} ${styles.wrap}`} aria-labelledby="location-title">
      <div className="location-intro">
        <p className={styles.locationBadge}>Our location</p>
        <RevealHeading as="h2" id="location-title" marked>
          Find us in <em>BTM.</em>
        </RevealHeading>
        <p className={styles.locationLead}>
          A Bengaluru address to make your own.{" "}<br />
          29th Main, BTM 2nd Stage.
        </p>
        <ul className={styles.locationFacts}>
          <li>
            <span className={styles.locationFactIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z" />
              </svg>
            </span>
            <div>
              <h3>Address</h3>
              <address>
                14/6, 29th Main Road, BTM 2nd Stage,
                {" "}<br />
                Kuvempu Nagar, Bengaluru 560076
              </address>
            </div>
          </li>
          <li>
            <span className={styles.locationFactIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 21V4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1V21M3.5 21h17M14.5 12.5h.01" />
              </svg>
            </span>
            <div>
              <h3>Finding the entrance</h3>
              <p>Ground floor · Right side gate</p>
            </div>
          </li>
          <li>
            <span className={styles.locationFactIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 15V9.5A3.5 3.5 0 0 1 9.5 6H16M18 9v5.5a3.5 3.5 0 0 1-3.5 3.5H8" />
              </svg>
            </span>
            <div>
              <h3>Get directions</h3>
              <p>Find the fastest route to us in Google Maps.</p>
              <a className={styles.locationFactLink} href={DIRECTIONS_URL} target="_blank" rel="noopener">
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        </ul>
      </div>{" "}
      <LocationMap />
    </section>
  );
}
