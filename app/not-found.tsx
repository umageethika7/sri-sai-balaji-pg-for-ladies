import type { Metadata } from "next";
import { BuildingOffice2Icon } from "@heroicons/react/24/outline";
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_HREF, SECTIONS, sectionPath } from "@/lib/site";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: `Page not found | ${BUSINESS_NAME}`,
  robots: { index: false, follow: true },
};

/** Shown for any unknown address, with a way back to the home page and every section. */
export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <a className={styles.brand} href="/" aria-label={`${BUSINESS_NAME}, home`}>
        <BuildingOffice2Icon className={styles.brandIcon} aria-hidden="true" />
        <span>
          <span>
            Sri Sai <em>Balaji</em>
          </span>
          <small>LUXURY PG FOR LADIES</small>
        </span>
      </a>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>This page isn’t here.</h1>
      <p className={styles.lead}>
        The link may be old or mistyped. Everything about the PG is on the home page.
      </p>
      <a className={styles.home} href="/">
        Back to the home page <span aria-hidden="true">→</span>
      </a>
      <nav className={styles.sections} aria-label="Sections">
        {SECTIONS.map(({ id, title }) => (
          <a key={id} href={sectionPath(id)}>
            {title}
          </a>
        ))}
      </nav>
      <p className={styles.call}>
        Prefer to talk? <a href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
      </p>
    </main>
  );
}
