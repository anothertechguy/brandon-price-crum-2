import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Quote as QuoteIcon } from "lucide-react";

import { Photo } from "@/components/photo";
import { SiteFooter, SiteNav } from "@/components/site-nav";
import {
  accessPoints,
  barAdmissions,
  bio,
  credentials,
  education,
  endorsement,
  memberships,
  quotes,
  site,
  values,
} from "@/content/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About ${site.formalName} — Trial Attorney` },
      { name: "description", content: bio.lede },
      { property: "og:title", content: `About ${site.formalName}` },
      { property: "og:description", content: bio.lede },
      { property: "og:url", content: `${__SITE_URL__}/about` },
    ],
    links: [{ rel: "canonical", href: `${__SITE_URL__}/about` }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main id="main">
        {/* HERO */}
        <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[oklch(0.97_0.005_250)] to-background" />
          <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-electric-soft/40 blur-[110px] -z-10" />

          <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-14 lg:grid-cols-[1.1fr_1fr] items-center">
            <div>
              <div className="eyebrow">About</div>
              <h1 className="mt-4 text-mega text-ink text-[clamp(2.6rem,6vw,4.6rem)]">
                The law is <span className="text-electric">a calling.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed">
                {bio.lede}
              </p>
            </div>

            {/* Capped, or the portrait is so much taller than the heading
                beside it that the row centres into a band of empty white. */}
            <div className="relative w-full max-w-sm justify-self-center lg:justify-self-end">
              <div className="absolute -inset-8 gradient-halo blur-2xl opacity-60 -z-10" />
              <div className="photo-pop aspect-[4/5]">
                <Photo id="gray-seated" priority sizes="(min-width: 1024px) 30vw, 100vw" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30 mix-blend-overlay" />
              </div>
            </div>
          </div>
        </section>

        {/* BIO */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 py-20 grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-32 self-start">
            <div className="eyebrow">Biography</div>
            <h2 className="mt-4 font-display font-black text-3xl lg:text-4xl text-ink leading-tight">
              Coahoma to Alabama State to FAMU Law.
            </h2>
          </div>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            {bio.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-sky-tint" />
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="eyebrow">Credentials</div>
            <h2 className="mt-3 text-mega text-ink text-[clamp(2.2rem,4.6vw,3.4rem)]">
              Recognition, <span className="text-electric">on the record.</span>
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {credentials.map((c) => (
                <div
                  key={c.title}
                  className="rounded-3xl border border-border bg-white p-7 shadow-[0_20px_50px_-30px_rgba(30,64,175,0.3)]"
                >
                  <div className="font-display font-black text-2xl text-ink">{c.title}</div>
                  <div className="mt-1 text-sm font-semibold text-electric">{c.issuer}</div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-border bg-white p-7">
                <div className="eyebrow">Education</div>
                <ul className="mt-4 space-y-4">
                  {education.map((e) => (
                    <li key={e.school}>
                      <div className="font-display font-bold text-ink leading-snug">{e.degree}</div>
                      <div className="text-sm text-ink/80">{e.school}</div>
                      <div className="text-sm text-muted-foreground">{e.detail}</div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-white p-7">
                <div className="eyebrow">Bar admissions</div>
                <ul className="mt-4 space-y-2 text-ink">
                  {barAdmissions.map((b) => (
                    <li key={b} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-white p-7">
                <div className="eyebrow">Memberships</div>
                <ul className="mt-4 space-y-2 text-sm text-ink">
                  {memberships.map((m) => (
                    <li key={m} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-electric shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
          <div className="eyebrow">What he names as core values</div>
          <h2 className="mt-3 text-mega text-ink text-[clamp(2.2rem,4.6vw,3.4rem)]">
            Transparency, determination,
            <br />
            <span className="text-electric">integrity, service.</span>
          </h2>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((v) => (
                <div
                  key={v.n}
                  className="rounded-3xl border border-border bg-white p-7 shadow-[0_20px_50px_-30px_rgba(30,64,175,0.3)]"
                >
                  <div className="font-display font-black text-3xl text-electric">{v.n}</div>
                  <div className="mt-3 font-display font-black text-xl text-ink">{v.title}</div>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="photo-pop aspect-[3/4] translate-y-6">
                <Photo id="gray-leaning" alt="" sizes="(min-width: 1024px) 20vw, 45vw" />
              </div>
              <div className="photo-pop aspect-[3/4]">
                <Photo id="gray-chin" alt="" sizes="(min-width: 1024px) 20vw, 45vw" />
              </div>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="mx-auto max-w-5xl px-5 lg:px-10 pb-24 text-center">
          <QuoteIcon className="h-12 w-12 mx-auto text-electric" />
          <blockquote className="mt-6 font-display font-black text-ink text-[clamp(1.5rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight">
            &ldquo;{quotes.worstDay.text}&rdquo;
          </blockquote>
          <div className="mt-6 text-sm uppercase tracking-[0.24em] text-muted-foreground">
            {site.name} — {quotes.worstDay.source}, {quotes.worstDay.year}
          </div>
        </section>

        {/* ACCESS */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-sky-tint" />
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="eyebrow">How the practice works</div>
            <h2 className="mt-3 text-mega text-ink text-[clamp(2.2rem,4.6vw,3.4rem)]">
              Access, <span className="text-electric">not obstacles.</span>
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {accessPoints.map((a) => (
                <div key={a.title} className="rounded-3xl border border-border bg-white p-8">
                  <h3 className="font-display font-black text-xl text-ink leading-snug">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ENDORSEMENT */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
          <figure className="rounded-[2rem] border border-border bg-white p-10 lg:p-14 shadow-[0_30px_80px_-40px_rgba(30,64,175,0.4)]">
            <blockquote className="font-display font-bold text-ink text-[clamp(1.3rem,2.8vw,2rem)] leading-snug">
              &ldquo;{endorsement.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-ink">{endorsement.attribution}</span> ·{" "}
              {endorsement.title}
            </figcaption>
          </figure>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 pb-12">
          <div className="relative overflow-hidden rounded-[2rem] gradient-brand p-10 lg:p-16 text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.3),transparent_50%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center">
              <div>
                <h3 className="font-display font-black text-3xl lg:text-4xl">
                  Tell him what happened.
                </h3>
                <p className="mt-4 max-w-xl text-white/85">
                  Consultations are free and confidential. Matters are handled on contingency —
                  there is no attorney&rsquo;s fee unless the case results in a recovery.
                </p>
              </div>
              <Link
                to="/contact"
                className="btn-ghost !bg-white !text-ink hover:!text-electric justify-self-start lg:justify-self-end"
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
