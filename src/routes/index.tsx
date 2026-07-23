import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  Building2,
  CarFront,
  HeartPulse,
  PackageX,
  Phone,
  Quote as QuoteIcon,
  Scale,
  Star,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

import { Photo } from "@/components/photo";
import { SiteFooter, SiteNav } from "@/components/site-nav";
import {
  contact,
  factStrip,
  legacy,
  mediaFeatures,
  practiceAreas,
  quotes,
  site,
} from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.formalName} — Trial Attorney | Alabama & Georgia` },
      { name: "description", content: site.description },
      { property: "og:title", content: `${site.formalName} — ${site.role}` },
      { property: "og:description", content: site.description },
      { property: "og:url", content: __SITE_URL__ },
    ],
    links: [{ rel: "canonical", href: __SITE_URL__ }],
  }),
  component: HomePage,
});

/**
 * Marquee items are credentials only, each one traceable to a source. A
 * previous build ran "Rising Stars 2024" (the actual selection is 2022–2026)
 * and a "Martin Luther King Leadership Award" whose issuer could not be
 * confirmed.
 */
/** Keyed to practiceAreas[].id — a missing key is a type error, not a blank tile. */
const practiceIcons: Record<(typeof practiceAreas)[number]["id"], LucideIcon> = {
  injury: CarFront,
  "wrongful-death": HeartPulse,
  malpractice: Stethoscope,
  premises: Building2,
  products: PackageX,
  "civil-rights": Scale,
};

const marquee = [
  "TOP 40 UNDER 40 · NATIONAL BLACK LAWYERS",
  "SUPER LAWYERS RISING STARS 2022–2026",
  "TOP 100 TRIAL LAWYERS",
  "LICENSED IN ALABAMA & GEORGIA",
  "FAMU COLLEGE OF LAW, 2018",
  "SERIOUS INJURY LAW GROUP",
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main id="main">
        {/* HERO */}
        <section className="relative isolate pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-tint via-background to-background" />
          <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-electric/20 blur-[120px] -z-10" />
          <div className="absolute top-40 -right-40 h-[420px] w-[420px] rounded-full bg-electric-soft/60 blur-[120px] -z-10" />

          <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-16 lg:grid-cols-[1.05fr_1fr] items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-electric" />
                <span className="text-[11px] uppercase tracking-[0.24em] font-bold text-ink">
                  Serious Injury Law Group · AL &amp; GA
                </span>
              </div>

              <h1 className="mt-6 text-mega text-ink text-[clamp(2.6rem,6.4vw,5rem)]">
                Standing in the gap between a wrong and{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-electric">a remedy.</span>
                  <span className="absolute inset-x-0 bottom-1 h-3 bg-electric-soft/70 -z-0 rounded-sm" />
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed">
                {site.name} is a trial attorney and partner with {site.firmShort}, representing
                people and families in personal injury, wrongful death, and civil rights matters —
                the cases where someone is up against an institution with far more resources than
                they have.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={contact.phoneHref} className="btn-primary">
                  <Phone className="h-4 w-4" /> {contact.phone}
                </a>
                <Link to="/contact" className="btn-ghost">
                  Send a message <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 max-w-2xl">
                {factStrip.map((s) => (
                  <div key={s.v} className="border-l-2 border-electric pl-4">
                    <dt className="font-display font-black text-xl text-ink">{s.k}</dt>
                    <dd className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mt-1 leading-snug">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Hero portrait. The two awards sit on separate cards on purpose —
                stacked together they read as though The National Black Lawyers
                conferred the Super Lawyers designation. */}
            <div className="relative">
              <div className="absolute -inset-10 gradient-halo blur-2xl opacity-80 -z-10" />
              <div className="absolute -inset-6 rounded-[2.5rem] gradient-brand opacity-20 blur-3xl -z-10" />

              <div className="relative photo-pop aspect-[4/5] bg-ink">
                <Photo id="desk-seated" priority sizes="(min-width: 1024px) 45vw, 100vw" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30 mix-blend-overlay" />

                {/* Both badges sit inside the frame. Hung outside it they get
                    clipped by the viewport on any screen where the photo
                    reaches the grid edge. */}
                <div className="absolute bottom-4 left-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-brand text-white">
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-black text-ink text-sm">Top 40 Under 40</div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      National Black Lawyers
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-electric-soft text-electric">
                    <Star className="h-5 w-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-black text-ink text-sm">Rising Stars</div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      Super Lawyers · 2022–26
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section
          className="border-y border-border bg-white py-6 overflow-hidden"
          aria-hidden="true"
        >
          <div className="flex whitespace-nowrap animate-marquee">
            {[...marquee, ...marquee].map((m, i) => (
              <div
                key={i}
                className="mx-8 flex items-center gap-8 font-display font-black text-sm sm:text-base text-ink/70"
              >
                {m}
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
              </div>
            ))}
          </div>
        </section>

        {/* PRACTICE */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] items-end">
            <div>
              <div className="eyebrow">The work</div>
              <h2 className="mt-4 text-mega text-ink text-[clamp(2.2rem,4.6vw,3.6rem)]">
                Prepared early.
                <br />
                <span className="text-electric">Explained plainly.</span>
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Most people meet a personal injury lawyer once, on the worst week of their life. That
              is the standard the work is held to — a case built carefully from the start, and a
              client who always knows exactly where it stands.
            </p>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 card-deck deck-glow">
            {practiceAreas.map((area, i) => (
              <div key={area.id} className="card-3d card-3d-hover card-edge overflow-hidden p-8">
                <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-brand text-white shadow-lg shadow-primary/40">
                  {(() => {
                    const Icon = practiceIcons[area.id];
                    return <Icon className="h-7 w-7" />;
                  })()}
                </div>
                <h3 className="mt-6 font-display font-black text-2xl text-ink">{area.title}</h3>
                <div className="mt-3 h-1 w-14 rounded-full gradient-brand" />
                <p className="mt-4 text-muted-foreground leading-relaxed">{area.blurb}</p>
              </div>
            ))}
          </div>
        </section>

        {/* QUOTE — his words, not the site's */}
        <section className="relative isolate py-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-tint via-white to-sky-tint" />
          <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-14 lg:grid-cols-2 items-center">
            <div className="relative">
              <div className="absolute -inset-8 gradient-halo opacity-70 blur-2xl -z-10" />
              <div className="photo-pop aspect-[4/5] max-w-md">
                <Photo id="blue-standing" sizes="(min-width: 1024px) 40vw, 100vw" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-white/20" />
              </div>
            </div>

            <div>
              <QuoteIcon className="h-10 w-10 text-electric" />
              <blockquote className="mt-6 font-display font-black text-ink text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.15] tracking-tight">
                &ldquo;{quotes.heard.text}&rdquo;
              </blockquote>
              <div className="mt-6 text-sm uppercase tracking-[0.24em] text-muted-foreground">
                {site.name} — {quotes.heard.source}, {quotes.heard.year}
              </div>
              <Link to="/about" className="btn-primary mt-10">
                Read his story <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* MEDIA */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">On the record</div>
              <h2 className="mt-4 text-mega text-ink text-[clamp(2.2rem,4.6vw,3.6rem)]">
                In the <span className="text-electric">press.</span>
              </h2>
            </div>
            <Link to="/media" className="btn-ghost">
              All coverage <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {mediaFeatures.map((m) => (
              <a
                key={m.title}
                href={m.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative overflow-hidden rounded-3xl bg-white border border-border shadow-[0_20px_50px_-30px_rgba(30,64,175,0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Photo
                    id={m.photo}
                    alt=""
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                  <div className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-electric">
                    {m.kind}
                  </div>
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-white/75">
                      {m.outlet} · {m.date}
                    </div>
                    <div className="mt-2 font-display font-black text-xl leading-tight">
                      {m.title}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* LEGACY — replaces a section promoting a book that does not exist */}
        {/* `isolate` is load-bearing on every section with a -z-10 backdrop:
            without its own stacking context the backdrop paints behind the
            page wrapper's opaque background and vanishes — which left this
            section's white text on white. */}
        <section className="relative isolate overflow-hidden py-24">
          <div className="absolute inset-0 -z-10 gradient-brand" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.35),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-12 lg:grid-cols-[1.4fr_1fr] items-center text-white">
            <div>
              <div className="eyebrow !text-white/80">{legacy.eyebrow}</div>
              <h2 className="mt-4 text-mega text-[clamp(2.2rem,5vw,4rem)]">{legacy.title}</h2>
              <p className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed">{legacy.lede}</p>
              <ul className="mt-8 space-y-3 max-w-xl">
                {legacy.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-white/90">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mx-auto">
              {/* Was navy-seated-smiling, the same shot already used two
                  sections up in the media feature grid. The dark backdrop
                  also plays better against this section's own dark gradient. */}
              <div className="relative photo-pop aspect-[3/4] w-64 rotate-3">
                <Photo id="blue-dark-backdrop" alt="" sizes="256px" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/40 mix-blend-overlay" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
