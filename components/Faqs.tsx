"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";
import styles from "./Faqs.module.css";

/** FAQs: intro on the left, a numbered accordion on the right with one answer open at a time. */
export default function Faqs() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className={styles.faqSection} aria-labelledby="faq-title">
      <div className={styles.faqInner}>
        <div className={styles.faqIntro}>
          <p className={styles.faqEyebrow}>FAQs</p>
          <h2 id="faq-title" className={styles.faqTitle}>
            Frequently
            {" "}<br />
            <span>Asked Questions</span>
          </h2>
          <p className={styles.faqLead}>
            Find quick answers to the most common questions about our PG, facilities, pricing and
            more.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div className={styles.faqItem} data-open={isOpen || undefined} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {/* The number is drawn by CSS, so it stays out of the heading text search engines read. */}
                    <span className={styles.faqNumber} data-number={String(index + 1).padStart(2, "0")} aria-hidden="true" />
                    <span className={styles.faqQuestion}>{faq.question}</span>
                    <svg className={styles.faqChevron} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div className={styles.faqAnswer} id={`faq-a-${index}`} role="region" aria-labelledby={`faq-q-${index}`}>
                  <div>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
