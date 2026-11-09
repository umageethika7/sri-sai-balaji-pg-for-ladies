# Sri Sai Balaji Luxury PG for Ladies

Live site: https://sri-sai-balaji-pg.vercel.app/

A mobile-first landing page built with Next.js (App Router), TypeScript, Tailwind CSS and Yarn. The page is prerendered as static HTML at build time.

## Run and build

```sh
yarn install
yarn dev        # http://localhost:3000
yarn typecheck
yarn build
yarn start      # serve the production build
```

Node.js 20.9 or newer and Yarn 4 (`corepack enable`) are required. `.yarnrc.yml` uses the `node-modules` linker.

## Styling

Tailwind CSS v4 is configured through `app/globals.css` and `postcss.config.mjs`. Tailwind's Preflight reset is deliberately not loaded, because it would restyle headings, lists, buttons and borders. Each component has its own CSS Module (`components/Name.module.css`, used as `styles.className`), and site-wide base styles (tokens, fonts, resets, page-state classes) live in `app/styles/global.css`. All of them sit in the `components` layer, so Tailwind utility classes added to any element override them. Classes that JavaScript toggles (`is-visible`, `is-revealed`, `menu-open`, `intro-ready` and so on) and Leaflet's own classes stay global and are written as `:global(...)` inside the modules. Brand tokens are available as utilities (`bg-violet`, `text-ink`, `bg-lime`, `font-brand` and so on).

## Design and behavior

- A text-only Bodoni Moda wordmark, with Gill Sans body typography and self-hosted Lato on devices without Gill Sans. Violet, lilac and lime accents.
- A split hero: “Luxury PG / For ladies.” in Playfair Display with a violet gradient and underline, a short welcome line, a room-exploration button and a directions link on the left; a room photo in a curved lavender-outlined frame on the right (stacked on mobile). The header pairs a lotus mark with the wordmark and a filled “Plan a visit” button.
- Full-height mobile navigation, with staggered entrances, keyboard focus handling and clear visit/call actions.
- Four fixed-colour room cards open a room-specific enquiry dialog with a ready-to-use WhatsApp link. The visit form stays independent.
- Five amenity chapters follow an upward circular arc inside a sticky section. Native scroll position drives one continuous arc, without per-chapter pauses or scale pulses: no gesture interception, speed limits, snapping or forced waits. Information-led layouts describe the facilities.
- Six selected property photos in one gallery. Mobile uses a lead photo, two staggered pairs and a final terrace photo; desktop uses a grid. Full-size viewing supports buttons, arrow keys, Escape and touch swipes.
- Embedded Google Maps, eight specific landmark routes, visit checklist, FAQ accordions and a frosted WhatsApp enquiry panel. A textured closing section carries the contact details and oversized wordmark.
- A brief branded entrance clears before the hero copy and photo rise into place. Other heading reveals begin at 45% visibility.
- OS reduced-motion support. Short landscape views use normal-flow chapters. Without JavaScript, navigation, facts, photo links and contact links remain usable.

## Section addresses

The site is one page, but each section has its own address: `/` (hero), `/rooms`, `/life-here`, `/gallery`, `/location`, `/nearby`, `/faqs` and `/visit`. The list lives in `SECTIONS` in `lib/site.ts`. While scrolling, the address bar follows the section on screen (without adding Back-button entries); clicking a section link scrolls there smoothly and adds one entry, so Back returns. Opening an address directly, in any letter case (`/FAQs`), loads the page at that section. Section addresses point search engines at `/` through their canonical tag, and only `/` is in the sitemap.

## Editing

| File                                   | Purpose                                                              |
| -------------------------------------- | -------------------------------------------------------------------- |
| `lib/site.ts`                          | Contact links, WhatsApp messages, rooms, photos, landmarks, FAQs, structured data |
| `app/layout.tsx`                       | Metadata, font preloads, structured data and the pre-paint intro script |
| `app/robots.ts`, `app/sitemap.ts`      | Generated `/robots.txt` and `/sitemap.xml`, both built from `SITE_URL` |
| `app/page.tsx`                         | Page composition                                                     |
| `app/[section]/page.tsx`               | Section addresses (/rooms, /faqs…): the same page, opened at that section |
| `lib/images.ts`                        | Responsive photos: `srcset`/`sizes` helpers. Each WebP photo has `-320w`, `-640w`, `-960w` and `-1280w` copies (only below 90% of its width); add copies for new photos |
| `components/SectionRouter.tsx`         | Keeps the address bar on the section in view; section links scroll smoothly |
| `app/globals.css`                      | Tailwind entry point, brand tokens and stylesheet order              |
| `app/styles/global.css`                | Site-wide base styles: tokens, fonts, resets, page-state classes      |
| `components/*.module.css`              | Each component's own styles (CSS Modules)                           |
| `components/SiteHeader.tsx`            | Header, mobile menu and wavy reading progress                        |
| `components/PageEffects.tsx`           | Entrance, heading reveals and reading progress value                |
| `components/Hero.tsx`                  | Home hero: copy, photo frame, wave and leaf decoration               |
| `components/RevealHeading.tsx`         | Letter-split headings used by the reveal animation                   |
| `components/RoomsSection.tsx`          | Room cards and the room enquiry dialog                               |
| `components/AmenityChapters.tsx`       | Full-screen amenity sequence and its fallbacks                       |
| `components/Gallery.tsx`               | Photo compositions, entrance motion and accessible lightbox          |
| `components/VisitInvitation.tsx`       | Visit form and its WhatsApp message                                  |
| `public/`                              | Photos, fonts, icons and textures                                     |

The repository includes the website source, optimized WebP photos, WOFF2 fonts and asset licenses. Local design archives, research, uncompressed originals, generated `public/` files and credentials are excluded from Git. See `public/assets/README.md` for image provenance and licenses; archive paths mentioned there refer to the original local workspace.

## Content boundaries

Facilities and policies come from the owner. Rent, deposit amounts and current availability must be confirmed with the owner. The site prepares a WhatsApp message; it does not send it or confirm a reservation.

Four photos show rooms, including one with the washroom entrance; one shows the common area and one shows the terrace. Study tables and chairs are provided in single and two sharing rooms. There is no invented dining, bathroom or security photography.

Landmark links use exact origin and destination place IDs; there are no invented commute estimates. The map is an external service. A direct Maps link remains available beneath the embed.

## SEO and tracking

All three settings are optional environment variables (see `.env.example`). Set them in Vercel → Settings → Environment Variables for **Production**, then redeploy. They are public by design, so never put secrets in them.

| Variable | Purpose | When empty |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Preferred https address, e.g. `https://www.example.com`. Drives the canonical URL, Open Graph URLs, `/robots.txt`, `/sitemap.xml` and the JSON-LD. | Uses `https://sri-sai-balaji-pg.vercel.app` |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID (`GTM-XXXXXXX`). Adds the GTM script and the `<noscript>` iframe at the top of `<body>` once each (`components/GoogleTagManager.tsx`). | No tracking code at all |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Only the `content` value of Search Console's HTML-tag verification meta. | No verification tag |

- **Structured data** (`lib/site.ts`): one JSON-LD graph with `LodgingBusiness`, `WebSite` and `WebPage`, built from the same name, address, phone, photos and facilities shown on the page. No prices, ratings, reviews or opening hours, because none are published. FAQ markup is deliberately omitted.
- **Images for sharing and schema:** `public/assets/photos/sri-sai-balaji-ladies-pg-btm-share.jpg` (1200×630 branded sharing preview: name, location, room types and phone beside the single sharing room photo; the plain photo version `sri-sai-balaji-pg-single-room-og.jpg` is kept) and `public/assets/icons/sri-sai-balaji-icon-512.png` (the header building icon, also used for the favicon, Apple touch icon and web manifest).
- **GA4:** add it as a *Google tag* inside the GTM container (Initialization – All Pages trigger), not in this code, so page views are never counted twice. The page is one URL, so section clicks don't create page views.
- **Consent:** if you add GA4 or advertising tags and serve visitors who are covered by consent rules (for example the EU/UK, or India's DPDP Act as its rules take effect), configure Consent Mode and a consent banner through a CMP template in GTM before publishing those tags.

## Deployment

The existing Vercel project is `sri-sai-balaji-pg`. A fresh clone is not linked automatically: use `vercel link` and select the existing project before deploying. No environment variables are needed by the website. `.env*`, original photos, research and archives are excluded from the upload; never copy credentials into `public/`, which is served as-is.

The verified deployment command is:

```sh
npx --yes vercel@60.1.3 --prod --scope heybadrinathwork-5305s-projects
```

Production deployment succeeded using CLI 60.1.3 with the explicit existing project scope. The globally installed CLI is older; update it with `npm i -g vercel@latest` for future use. `vercel.json` selects the Next.js framework preset and Yarn install/build commands; security headers are set in `next.config.ts`. See `design-qa.md` for verification details.
