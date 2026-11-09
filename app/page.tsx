import AmenityChapters from "@/components/AmenityChapters";
import Faqs from "@/components/Faqs";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import LocationSection from "@/components/LocationSection";
import NearbyPlaces from "@/components/NearbyPlaces";
import PageEffects from "@/components/PageEffects";
import RoomsSection from "@/components/RoomsSection";
import SectionRouter from "@/components/SectionRouter";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import VisitInvitation from "@/components/VisitInvitation";
import { WHATSAPP_GENERAL_URL } from "@/lib/site";
import styles from "./page.module.css";

/**
 * Runs before first paint so the branded entrance shows without a flash of the page. It sits at the
 * top of the home page (not the layout), so other pages such as the 404 never carry it. Only on the
 * home address: /rooms, /faqs… open straight at their section.
 */
const introScript = `if (location.pathname === "/" && (!location.hash || location.hash === "#home") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("intro-loading");
  setTimeout(() => document.documentElement.classList.remove("intro-loading"), 1200);
}`;

/** Without JavaScript the menu toggle is hidden and a plain section list takes its place. */
const noScriptNav = `<style>[aria-controls="mobile-menu"] { display: none; }</style>
<nav class="basic-nav" aria-label="Page navigation"><a href="#rooms">Rooms</a><a href="#life-here">Life here</a><a href="#gallery">Gallery</a><a href="#location">Location</a><a href="#faqs">FAQs</a></nav>`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <div className={styles.arrival} aria-hidden="true">
        <div className={styles.arrivalBrand}>
          <span>Sri Sai</span>
          <strong>Balaji</strong>
          <small>LUXURY PG FOR LADIES</small>
        </div>{" "}
        <span className={styles.arrivalLine}></span>
      </div>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <noscript dangerouslySetInnerHTML={{ __html: noScriptNav }} />
      <main id="main">
        <Hero />
        <RoomsSection />
        <AmenityChapters />
        <Gallery />
        <LocationSection />
        <NearbyPlaces />
        <Faqs />
        <VisitInvitation />
      </main>
      <SiteFooter />
      <a
        id="whatsapp-chat"
        className={styles.whatsappFloat}
        href={WHATSAPP_GENERAL_URL}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">
          <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
        </svg>
      </a>
      <PageEffects />
      <SectionRouter />
    </>
  );
}
