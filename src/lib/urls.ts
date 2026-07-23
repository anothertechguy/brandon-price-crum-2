/** Absolute origin for canonical and OG tags. Injected at build time. */
declare const __SITE_URL__: string;
/** Year the bundle was built. Injected at build time. */
declare const __BUILD_YEAR__: number;

export const SITE_URL = __SITE_URL__;

/**
 * Year shown in the footer copyright line.
 *
 * Fixed at build time rather than read from the clock: every page is
 * prerendered, so a browser-side `new Date()` would disagree with the baked
 * HTML for anyone loading the site after the build year rolls over.
 */
export const BUILD_YEAR = __BUILD_YEAR__;

/**
 * Prefixes a root-relative asset path with Vite's base.
 *
 * Needed because GitHub Pages serves project repos from `/<repo>/`. Paths that
 * Vite sees as imports get rewritten automatically; plain strings — the photo
 * manifest, the favicon — do not, so they route through here.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

/** Absolute URL for a route, used for canonical links and og:url. */
export function canonical(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const suffix = path === "/" ? "" : path;
  return `${SITE_URL}${base}${suffix}`;
}
