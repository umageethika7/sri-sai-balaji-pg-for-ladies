import type { MetadataRoute } from "next";
import { BUSINESS_NAME } from "@/lib/site";

/** Web app manifest: name, colours and icons for "Add to home screen" and browsers that read it. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS_NAME,
    short_name: "Sri Sai Balaji PG",
    description:
      "Ladies PG in BTM 2nd Stage, Bengaluru with single, two, three and four sharing rooms, home-style meals and 24/7 secure access.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f9f8fe",
    lang: "en-IN",
    icons: [
      { src: "/assets/icons/sri-sai-balaji-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/assets/icons/sri-sai-balaji-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/assets/icons/sri-sai-balaji-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
