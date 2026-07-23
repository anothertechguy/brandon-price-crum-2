import { photos, type PhotoId } from "@/lib/photos";

/**
 * The generated manifest stores root-absolute paths ("/photos/…"), which is
 * correct on the real domain but wrong wherever the site is served from a
 * subpath — GitHub Pages project sites are `/<repo>/`. Vite rewrites the paths
 * it can see in markup; these live in a data file, so they need the base
 * applied here. Handles both plain srcs and full srcsets.
 */
const base = import.meta.env.BASE_URL;
const withBase = (paths: string) =>
  base === "/" ? paths : paths.replaceAll("/photos/", `${base}photos/`);

/**
 * Renders one of the photographs from the generated manifest.
 *
 * AVIF first, then WebP, then JPEG for anything older. `width`/`height` come
 * from the source file so the browser reserves the right box before bytes
 * arrive — without them every photo on the page shifts its neighbours as it
 * loads. The blurred base64 placeholder sits underneath as the background so a
 * slot never flashes empty grey.
 */
export function Photo({
  id,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  alt,
}: {
  id: PhotoId;
  className?: string;
  sizes?: string;
  /** Set on the LCP image only — it opts out of lazy loading. */
  priority?: boolean;
  /** Overrides the manifest's alt text; pass "" for purely decorative uses. */
  alt?: string;
}) {
  const photo = photos[id];

  return (
    <picture>
      <source type="image/avif" srcSet={withBase(photo.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={withBase(photo.webp)} sizes={sizes} />
      <img
        src={withBase(photo.src)}
        srcSet={withBase(photo.jpg)}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt ?? photo.alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${className}`}
        style={{
          objectPosition: photo.position,
          backgroundImage: `url("${photo.placeholder}")`,
          backgroundSize: "cover",
          backgroundPosition: photo.position,
        }}
      />
    </picture>
  );
}
