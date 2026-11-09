import type { ReactNode } from "react";
import styles from "./LifeCards.module.css";

/** Line icons for the Life here cards, drawn in a 24×24 viewBox. */
const ICONS = {
  bed: <path d="M3 18V7M3 13h18v5M21 18v-4a3 3 0 0 0-3-3H10v2M6.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
  desk: <path d="M3 9h12M5 9v11M13 9v11M5 14h8M16 20v-6h4v6M16 14V9.5a2 2 0 0 1 4 0V14" />,
  wardrobe: <path d="M5 3h14v18H5ZM12 3v18M9.5 11v2M14.5 11v2M5 21v1M19 21v1" />,
  water: <path d="M3 8c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 13c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />,
  cup: <path d="M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-4ZM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6.8-.6 1.7 0 2.5M11 3.5c-.6.8-.6 1.7 0 2.5" />,
  cloche: <path d="M3 17h18M4.5 17a7.5 7.5 0 0 1 15 0M12 7V5.5M10.5 5.5h3M5 20h14" />,
  cutlery: <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7v2h3v9M17 3v18" />,
  pot: <path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6ZM2.5 10h19M9 4c-.6.8-.6 1.7 0 2.5M12 4c-.6.8-.6 1.7 0 2.5M15 4c-.6.8-.6 1.7 0 2.5" />,
  people: <path d="M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2M16 5a3 3 0 0 1 0 5.8M17.5 14.4c2 .6 3.2 2.3 3.5 5.1" />,
  drop: <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" />,
  fingerprint: <path d="M6.5 10.5a5.5 5.5 0 0 1 11 0v2M9 11a3 3 0 0 1 6 0c0 3.5-.8 6.5-2.5 9M12 11c0 3.6-.8 6.8-3 9.5M6.5 15c0 2-.4 3.6-1.2 5M17.5 15.5c0 1.6-.3 3.2-.8 4.5M4.5 7.5a9 9 0 0 1 15 0" />,
  camera: <path d="M3 8.5 15 5l2 5.5-12 3.5ZM10 12.5 11.5 17M8.5 17h6M17 10.5l2.5-1M18 7.5l2.5-1" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6ZM8.5 12l2.5 2.5 4.5-5" />,
  person: <path d="M12 11.5a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6ZM4.5 21c.7-4 3.6-6.5 7.5-6.5s6.8 2.5 7.5 6.5M8.5 6.8c2.2.6 4.8.6 7 0" />,
  broom: <path d="M15 3 11.5 10M9 9.5l6 3-1.5 3.5c-.8 1.8-2.4 3.4-4.5 4.5L4 18c1.6-1.6 2.6-3.4 3.2-5.3ZM8.2 14.6l3.4 1.7" />,
  wifi: <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 15.8a5 5 0 0 1 6.4 0M12 19.5v.01" />,
  battery: <path d="M3 8h16v8H3ZM19 10.5h2v3h-2M11.5 9.5 9 12.5h3l-2.5 3" />,
  washer: <path d="M5 3h14v18H5ZM5 7h14M8 5h.01M11 5h.01M12 17.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM10 14.5c1.2.8 2.8.8 4 0" />,
  leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l7-7" />,
  hanger: <path d="M12 7.5a2 2 0 1 1 2-2c0 1-1 1.5-2 2.2v1.6M12 9.3 3.5 15.5c-.8.6-.4 1.5.5 1.5h16c.9 0 1.3-.9.5-1.5Z" />,
} satisfies Record<string, ReactNode>;

export type LifeIcon = keyof typeof ICONS;

export const Icon = ({ name }: { name: LifeIcon }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

/** Card shell: a header label with a thin rule after it, then the slide's content. */
export function LifeCard({ label, variant, children }: { label: string; variant: string; children: ReactNode }) {
  return (
    <div className={`${styles.lifeCard} ${styles[`lifeCard${variant[0].toUpperCase()}${variant.slice(1)}`] ?? ""}`}>
      <p className={styles.lifeCardLabel}>{label}</p>
      {children}
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Slide 1: a 2×2 grid of tiles with filled icon circles. */
export function RoomTiles({ items }: { items: { icon: LifeIcon; title: string; text: string }[] }) {
  return (
    <ul className={styles.lifeTiles}>
      {items.map((item) => (
        <li key={item.title} className={styles.lifeTile}>
          <span className={`${styles.lifeIcon} ${styles.lifeIconFilled}`}>
            <Icon name={item.icon} />
          </span>
          <span>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Slide 2: three meal tiles (one shared colour) and the kitchen details beneath. */
export function MealsAndKitchen({
  meals,
  rows,
}: {
  meals: { icon: LifeIcon; name: string }[];
  rows: { icon: LifeIcon; title: string; text: string }[];
}) {
  return (
    <>
      <ul className={styles.lifeMeals} aria-label="Breakfast, lunch and dinner served daily">
        {meals.map((meal, index) => (
          <li key={meal.name}>
            <span className={styles.lifeIcon}>
              <Icon name={meal.icon} />
            </span>
            <strong>{meal.name}</strong>
            <small>{pad(index + 1)}</small>
          </li>
        ))}
      </ul>
      <ul className={styles.lifeKitchen}>
        {rows.map((row) => (
          <li key={row.title}>
            <span className={styles.lifeIcon}>
              <Icon name={row.icon} />
            </span>
            <span>
              <strong>{row.title}</strong>
              <span>{row.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Slides 3 and 5: horizontal rows — icon circle, divider, text, optional number badge. */
export function FeatureRows({
  items,
  numbered,
}: {
  items: { icon: LifeIcon; title: string; text: string }[];
  numbered?: boolean;
}) {
  return (
    <ul className={styles.lifeRows}>
      {items.map((item, index) => (
        <li key={item.title}>
          <span className={styles.lifeIcon}>
            <Icon name={item.icon} />
          </span>
          <span className={styles.lifeRowsText}>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </span>
          {numbered && <small className={styles.lifeBadge}>{pad(index + 1)}</small>}
        </li>
      ))}
    </ul>
  );
}

/** Slide 4: a 2×2 grid with icon circles, number badges and a small label per item. */
export function EssentialTiles({ items }: { items: { icon: LifeIcon; tag: string; title: string; text: string }[] }) {
  return (
    <ul className={`${styles.lifeTiles} ${styles.lifeTilesStacked}`}>
      {items.map((item, index) => (
        <li key={item.title} className={styles.lifeTile}>
          <span className={styles.lifeTileTop}>
            <span className={styles.lifeIcon}>
              <Icon name={item.icon} />
            </span>
            <small className={styles.lifeBadge}>{pad(index + 1)}</small>
          </span>
          <span>
            <small className={styles.lifeTag}>{item.tag}</small>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
