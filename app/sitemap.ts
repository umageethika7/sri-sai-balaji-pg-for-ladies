import type { MetadataRoute } from "next";
import { SITE_URL, galleryCategories } from "@/lib/site";

/**
 * The site is a single page. Section addresses (/rooms, /faqs…) point search engines at the
 * home page with a canonical tag, so only the home page is listed, together with its photos
 * for image search. lastModified is the build time, so it changes with each deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const photos = galleryCategories.flatMap(({ photos }) => photos.map(({ src }) => new URL(src, SITE_URL).toString()));
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [...new Set(photos)],
    },
  ];
}
