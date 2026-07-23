/** Injected by `define` in vite.config.ts. */

/** Absolute site origin, no trailing slash — for canonical and og:url tags. */
declare const __SITE_URL__: string;

/**
 * The year the site was built. Frozen at build time on purpose: pages are
 * prerendered, so reading the clock in the browser would disagree with the
 * baked HTML every New Year and trip a hydration mismatch.
 */
declare const __BUILD_YEAR__: number;
