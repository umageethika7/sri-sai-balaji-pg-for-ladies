/**
 * Responsive image helpers. Every WebP photo in public/assets/photos and public/assets/rooms has
 * smaller copies named `name-320w.webp`, `name-640w.webp`, `name-960w.webp` and `name-1280w.webp`,
 * made only for widths below 90% of the original. Phones then download a copy close to the size
 * they show instead of the full desktop photo. When adding a photo, create its copies with the
 * same rule (for example with sharp) or it simply falls back to the original.
 */
const VARIANT_WIDTHS = [320, 640, 960, 1280] as const;

/** `srcset` for a photo: its smaller copies plus the original. Undefined for non-WebP files. */
export function srcSetFor(src: string, width: number): string | undefined {
  if (!src.endsWith(".webp")) return undefined;
  const copies = VARIANT_WIDTHS.filter((w) => w < width * 0.9).map(
    (w) => `${src.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`,
  );
  return copies.length ? [...copies, `${src} ${width}w`].join(", ") : undefined;
}

/** One `sizes` entry: a media query (or null for the default) and the frame's CSS width there. */
type Slot = [query: string | null, frameWidth: string];

/**
 * `sizes` for an image that is cropped to fill its frame (object-fit: cover). A photo wider than
 * its frame is scaled to the frame's height, so it is shown wider than the frame by
 * imageAspect / frameAspect; asking for that width keeps the crop sharp.
 */
export function coverSizes(slots: Slot[], imageAspect: number, frameAspect: number): string {
  const factor = Math.max(1, imageAspect / frameAspect);
  return slots
    .map(([query, frameWidth]) => {
      const width = factor > 1.02 ? `calc(${frameWidth} * ${factor.toFixed(2)})` : frameWidth;
      return query ? `${query} ${width}` : width;
    })
    .join(", ");
}
