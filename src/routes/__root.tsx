import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouter,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { barAdmissions, contact, site } from "@/content/site";

/** Prefixes a public-directory path with the configured base. */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

/**
 * Attorney schema, so search engines get the firm, licensure and contact
 * details from a structured source rather than inferring them from the copy.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: site.formalName,
  description: site.description,
  url: __SITE_URL__,
  telephone: contact.phone,
  email: contact.email,
  image: `${__SITE_URL__}${asset("/photos/navy-headshot-1080.jpg")}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.office.street,
    addressLocality: contact.office.city,
    addressRegion: contact.office.state,
    postalCode: contact.office.zip,
    addressCountry: "US",
  },
  areaServed: barAdmissions.map((s) => ({ "@type": "State", name: s })),
  memberOf: { "@type": "Organization", name: site.firm },
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display font-black text-7xl text-ink">404</h1>
        <h2 className="mt-4 font-display font-bold text-xl text-ink">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          That page doesn&rsquo;t exist or has moved.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display font-black text-2xl text-ink">This page didn&rsquo;t load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try refreshing, or reach the office directly at{" "}
          <a href={contact.phoneHref} className="text-electric font-semibold">
            {contact.phone}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary"
          >
            Try again
          </button>
          <Link to="/" className="btn-ghost">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: site.formalName },
      { name: "theme-color", content: "#0b1020" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.formalName },
      {
        property: "og:image",
        content: `${__SITE_URL__}${asset("/photos/navy-headshot-1080.jpg")}`,
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: asset("/favicon.ico"), type: "image/x-icon" },
      // Self-hosted, so there is no third-party font request to wait on — and
      // no third party learning who reads the site.
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: asset("/fonts/inter-latin.woff2"),
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: asset("/fonts/archivo-latin.woff2"),
        crossOrigin: "anonymous",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </>
  );
}
