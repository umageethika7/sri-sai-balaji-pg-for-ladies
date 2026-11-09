import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS_NAME, SECTIONS } from "@/lib/site";
import Home from "../page";

/**
 * /rooms, /life-here, /gallery, /location, /faqs and /visit: the same one-page site,
 * opened scrolled to that section (SectionRouter does the scrolling). Any spelling works
 * (/FAQs shows FAQs and the address is tidied to /faqs); any other path is a 404.
 */
const findSection = (slug: string) => SECTIONS.find(({ id }) => id === slug.toLowerCase());

export function generateStaticParams() {
  return SECTIONS.map(({ id }) => ({ section: id }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const match = findSection((await params).section);
  if (!match) return {};
  return {
    title: `${match.title} | ${BUSINESS_NAME}`,
    // Every section path shows the same page, so search engines are pointed at the home page.
    alternates: { canonical: "/" },
  };
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  if (!findSection((await params).section)) notFound();
  return <Home />;
}
