import { PHONE_HREF, WHATSAPP_GENERAL_URL, sectionPath } from "@/lib/site";
import styles from "./SiteFooter.module.css";

const exploreLinks = [
  { href: sectionPath("rooms"), label: "Rooms" },
  { href: sectionPath("life-here"), label: "Life here" },
  { href: sectionPath("gallery"), label: "Gallery" },
  { href: sectionPath("faqs"), label: "FAQs" },
];

export default function SiteFooter() {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.siteFooterInner}>
        <div className={styles.siteFooterTop}>
          <div>
            <a className={styles.siteFooterBrand} href={sectionPath("home")} aria-label="Sri Sai Balaji Luxury PG for Ladies, back to top">
              <span className={styles.siteFooterBrandName}>
                <span>Sri Sai</span> <strong>Balaji</strong>
              </span>
              <span className={styles.siteFooterBrandSub}>Luxury PG for ladies</span>
            </a>
            <p className={styles.siteFooterTagline}>
              A comfortable, secure and homely PG for working professionals and students in BTM 2nd
              Stage, Bengaluru.
            </p>
          </div>
          <a className={styles.siteFooterBook} href={sectionPath("visit")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
              <path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
            </svg>
            Book a Visit
          </a>
        </div>

        <div className={styles.siteFooterColumns}>
          <nav aria-labelledby="footer-explore">
            <p className={styles.siteFooterHeading} id="footer-explore">Explore</p>
            <ul className={styles.siteFooterLinks}>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={styles.siteFooterHeading}>Location</p>
            <div className={styles.siteFooterAddress}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.8" r="2.3" />
              </svg>
              <div>
                <address>
                  14/6, 29th Main Road
                  {" "}<br />
                  BTM 2nd Stage, Kuvempu Nagar
                  {" "}<br />
                  Bengaluru 560076
                </address>
                <a className={styles.siteFooterMaps} href={sectionPath("location")}>
                  View on Maps <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div>
            <p className={styles.siteFooterHeading}>Contact us</p>
            <div className={styles.siteFooterContact}>
              <a href={WHATSAPP_GENERAL_URL} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
                <svg viewBox="0 0 256 256" aria-hidden="true" className={styles.isFilled}>
                  <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
                </svg>
              </a>
              <a href={PHONE_HREF} aria-label="Call 88833 99299">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 3.5h2.6l1.4 3.8-1.9 1.3a11 11 0 0 0 6.7 6.7l1.3-1.9 3.8 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.siteFooterBottom}>
          <p>© {new Date().getFullYear()} Sri Sai Balaji - Luxury PG for Ladies. All rights reserved.</p>
          <a className={styles.siteFooterTopLink} href={sectionPath("home")}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
