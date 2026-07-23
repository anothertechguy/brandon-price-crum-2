import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

import { Photo } from "@/components/photo";
import { SiteFooter, SiteNav } from "@/components/site-nav";
import { contact, mediaFeatures, pressOutlets, quotes, site } from "@/content/site";

const description =
  "Press coverage and interviews featuring trial attorney Brandon Price-Crum of Serious Injury Law Group.";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: `Media & Press — ${site.formalName}` },
      { name: "description", content: description },
      { property: "og:title", content: `${site.formalName} — Media & Press` },
      { property: "og:description", content: description },
      { property: "og:url", content: `${__SITE_URL__}/media` },
    ],
    links: [{ rel: "canonical", href: `${__SITE_URL__}/media` }],
  }),
  component: MediaPage,
});

function MediaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main id="main">
        {/* HERO */}
        <section className="relative isolate pt-32 lg:pt-40 pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[oklch(0.94_0.03_255)] to-background" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[600px] rounded-full bg-electric/20 blur-[120px] -z-10" />

          <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-14 lg:grid-cols-[1.2fr_1fr] items-end">
            <div>
              <div className="eyebrow">Media &amp; press</div>
              <h1 className="mt-4 text-mega text-ink text-[clamp(2.6rem,6.4vw,5rem)]">
                On the <span className="text-electric">record.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed">
                Interviews and coverage on civil rights work, representing families after
                catastrophic injury, and making the legal process easier to reach.
              </p>
            </div>
            {/* Capped, or the portrait is so much taller than the heading
                beside it that the row centres into a band of empty white. */}
            <div className="relative w-full max-w-[20rem] justify-self-center lg:justify-self-end">
              <div className="absolute -inset-6 gradient-halo blur-2xl opacity-70 -z-10" />
              <div className="photo-pop aspect-[4/5]">
                <Photo id="navy-headshot" priority sizes="(min-width: 1024px) 20rem, 100vw" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30 mix-blend-overlay" />
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES — only items with a checkable source */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 pb-24">
          <div className="grid gap-8 md:grid-cols-2">
            {mediaFeatures.map((f) => (
              <article
                key={f.title}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-border shadow-[0_20px_50px_-30px_rgba(30,64,175,0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Photo
                    id={f.photo}
                    alt=""
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <div className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-electric">
                    {f.kind}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-8">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                    {f.outlet} · {f.date}
                  </div>
                  <h2 className="mt-3 font-display font-black text-2xl text-ink leading-tight">
                    {f.title}
                  </h2>
                  <p className="mt-3 flex-1 text-muted-foreground leading-relaxed">{f.dek}</p>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-electric hover:gap-3 transition-all"
                  >
                    Read the piece <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* OUTLET WALL */}
        <section className="relative isolate mx-auto max-w-7xl px-5 lg:px-10 pb-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-10 lg:p-14 shadow-[0_50px_100px_-40px_oklch(0.4_0.2_258/0.6)]">
            <div className="absolute inset-0 gradient-brand opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_0%,rgba(255,255,255,0.4),transparent_60%)]" />
            <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/25 blur-[90px]" />

            <div className="relative">
              <div className="eyebrow !text-white/85">As featured in</div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pressOutlets.map((o) => (
                  <li
                    key={o.name}
                    className="rounded-2xl border border-white/25 bg-white/10 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:border-white/50"
                  >
                    <div className="font-display font-black text-lg text-white leading-tight">
                      {o.name}
                    </div>
                    <div className="text-xs uppercase tracking-[0.18em] text-white/65 mt-1">
                      {o.note}
                    </div>
                  </li>
                ))}
              </ul>
              {/* Outlets are set as wordmarks rather than logos: no marks were
                  licensed, and reproducing a broadcaster's real logo without
                  permission is its own problem. */}
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="mx-auto max-w-5xl px-5 lg:px-10 pb-24 text-center">
          <blockquote className="font-display font-black text-ink text-[clamp(1.4rem,3.2vw,2.4rem)] leading-[1.15] tracking-tight">
            &ldquo;{quotes.stillTheFight.text}&rdquo;
          </blockquote>
          <div className="mt-6 text-sm uppercase tracking-[0.24em] text-muted-foreground">
            {site.name} — {quotes.stillTheFight.source}, {quotes.stillTheFight.year}
          </div>
        </section>

        {/* PRESS CONTACT */}
        <section className="mx-auto max-w-7xl px-5 lg:px-10 pb-12">
          <div className="relative overflow-hidden rounded-[2rem] gradient-brand p-10 lg:p-14 text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.3),transparent_50%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center">
              <div>
                <div className="eyebrow !text-white/80">Press inquiries</div>
                <h2 className="mt-3 font-display font-black text-3xl lg:text-4xl">
                  Working on a story?
                </h2>
                <p className="mt-4 max-w-xl text-white/85">
                  Reach the office directly for interview requests, background, or comment.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <a
                  href={contact.phoneHref}
                  className="btn-ghost !bg-white !text-ink hover:!text-electric"
                >
                  <Phone className="h-4 w-4" /> {contact.phone}
                </a>
                {/* btn-ghost paints a white background, so an override to
                    white text needs the background cleared too or the label
                    disappears. */}
                <a
                  href={contact.emailHref}
                  className="btn-ghost !bg-white/10 !border-white/60 !text-white backdrop-blur-sm hover:!bg-white/20 hover:!text-white hover:!border-white"
                >
                  <Mail className="h-4 w-4" /> {contact.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
