import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { Photo } from "@/components/photo";
import { SiteFooter, SiteNav } from "@/components/site-nav";
import { contact, legal, site } from "@/content/site";

const description = `Contact trial attorney ${site.name} of ${site.firmShort}. Free, confidential consultations in Alabama and Georgia.`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact ${site.formalName}` },
      { name: "description", content: description },
      { property: "og:title", content: `Contact ${site.formalName}` },
      { property: "og:description", content: description },
      { property: "og:url", content: `${__SITE_URL__}/contact` },
    ],
    links: [{ rel: "canonical", href: `${__SITE_URL__}/contact` }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  /**
   * The site is prerendered static — there is no server to accept a POST, and a
   * form that silently swallowed a message would be worse than no form. So this
   * composes the message into the visitor's own mail client, where they can see
   * exactly what is being sent and to whom.
   *
   * Swap this for a real endpoint (server function, form service) when the site
   * gets a backend, and drop the note under the button.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (k: string) => String(data.get(k) ?? "").trim();

    const body = [
      `Name: ${value("first")} ${value("last")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone") || "—"}`,
      `Case type: ${value("case") || "—"}`,
      "",
      value("message"),
    ].join("\n");

    const href = `${contact.emailHref}?subject=${encodeURIComponent(
      `Website enquiry — ${value("first")} ${value("last")}`.trim(),
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main id="main">
        <section className="relative isolate pt-32 lg:pt-40 pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-tint to-background" />
          <div className="absolute -top-20 -left-32 h-[500px] w-[500px] rounded-full bg-electric/20 blur-[130px] -z-10" />
          <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-electric-soft/50 blur-[110px] -z-10" />

          <div className="mx-auto max-w-7xl px-5 lg:px-10 grid gap-14 lg:grid-cols-[1fr_1.15fr] items-start">
            {/* Left — details */}
            <div>
              <div className="eyebrow">Contact</div>
              <h1 className="mt-4 text-mega text-ink text-[clamp(2.6rem,6vw,4.4rem)]">
                Tell him what <span className="text-electric">happened.</span>
              </h1>
              <p className="mt-7 max-w-lg text-lg text-muted-foreground leading-relaxed">
                Consultations are free and confidential. Matters are handled on contingency — there
                is no attorney&rsquo;s fee unless the case results in a recovery.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 transition-colors hover:border-electric"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl gradient-brand text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                      Phone
                    </span>
                    <span className="mt-1 block font-display font-black text-ink">
                      {contact.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={contact.emailHref}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 transition-colors hover:border-electric"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl gradient-brand text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="leading-tight min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                      Email
                    </span>
                    <span className="mt-1 block font-display font-black text-ink break-words">
                      {contact.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl gradient-brand text-white">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                      Office
                    </div>
                    <div className="mt-1 font-display font-black text-ink">
                      {contact.office.label}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {contact.office.street}
                      <br />
                      {contact.office.city}, {contact.office.state} {contact.office.zip}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-white p-5">
                <div className="eyebrow">Firm offices</div>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">
                  {contact.cities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Was gray-leaning, already used twice on the About values
                  gallery — this page gets its own portrait instead. */}
              <div className="mt-10 relative max-w-xs">
                <div className="absolute -inset-6 gradient-halo blur-2xl opacity-70 -z-10" />
                <div className="photo-pop aspect-[3/4]">
                  <Photo id="navy-seated-serious" sizes="320px" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30 mix-blend-overlay" />
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="relative">
              <div className="absolute -inset-4 gradient-brand opacity-15 blur-3xl rounded-[2.5rem] -z-10" />
              <form
                onSubmit={handleSubmit}
                className="relative rounded-[2rem] bg-white border border-border p-8 lg:p-10 shadow-[0_40px_100px_-40px_rgba(30,64,175,0.45)]"
              >
                <div className="eyebrow">Start a conversation</div>
                <h2 className="mt-3 font-display font-black text-2xl lg:text-3xl text-ink leading-tight">
                  Share what you can.
                </h2>

                {sent ? (
                  <div className="mt-10 rounded-2xl bg-sky-tint border border-electric/30 p-8 text-center">
                    <div className="font-display font-black text-2xl text-ink">
                      Your email is ready to send.
                    </div>
                    <p className="mt-3 text-muted-foreground">
                      Your mail app should have opened with the message filled in. If it
                      didn&rsquo;t, write to{" "}
                      <a href={contact.emailHref} className="font-semibold text-electric">
                        {contact.email}
                      </a>{" "}
                      or call{" "}
                      <a href={contact.phoneHref} className="font-semibold text-electric">
                        {contact.phone}
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 grid gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="First name" name="first" autoComplete="given-name" required />
                      <Field label="Last name" name="last" autoComplete="family-name" required />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        label="Email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                      />
                      <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
                    </div>
                    <Field
                      label="Case type"
                      name="case"
                      placeholder="Car accident, wrongful death, civil rights…"
                    />
                    <div>
                      <label
                        htmlFor="message"
                        className="text-[11px] uppercase tracking-[0.22em] font-bold text-ink"
                      >
                        What happened?
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-ink placeholder:text-muted-foreground/60 focus:border-electric focus:ring-4 focus:ring-electric/15 outline-none transition"
                        placeholder="Share as much or as little as you like."
                      />
                    </div>
                    <button type="submit" className="btn-primary justify-center mt-2">
                      Compose email <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      This opens the message in your own mail app so nothing is sent without you
                      seeing it. {legal.notice}
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-[11px] uppercase tracking-[0.22em] font-bold text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-ink placeholder:text-muted-foreground/60 focus:border-electric focus:ring-4 focus:ring-electric/15 outline-none transition"
      />
    </div>
  );
}
