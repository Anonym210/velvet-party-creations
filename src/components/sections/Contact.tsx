"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";
import { FormEvent, useState } from "react";

const occasions = [
  "Geburtstag",
  "Baby Shower",
  "Kindergeburtstag",
  "Hochzeit",
  "Firmenanlass",
  "Taufe",
  "Sonstiges",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const phone = data.get("phone") as string;
    const email = data.get("email") as string;
    const occasion = data.get("occasion") as string;
    const date = data.get("date") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(
      `Anfrage: ${occasion} – Velvet Party Creations`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nTelefon: ${phone}\nE-Mail: ${email}\nAnlass: ${occasion}\nDatum: ${date}\n\nNachricht:\n${message}`,
    );

    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      form.reset();
    }, 800);
  };

  return (
    <section id="kontakt" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kontakt"
          title="Lassen Sie uns Ihre Vision verwirklichen"
          subtitle="Senden Sie uns eine unverbindliche Anfrage – wir melden uns persönlich bei Ihnen."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <FadeIn direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              <div className="rounded-3xl bg-[#25D366]/10 p-8 ring-1 ring-[#25D366]/20">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-dark">WhatsApp</p>
                    <p className="text-sm text-taupe">Schnell & persönlich</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-taupe">
                  Schreiben Sie uns direkt auf WhatsApp für eine schnelle
                  Rückmeldung und persönliche Beratung.
                </p>
                <Button
                  href={`${SITE.whatsapp}?text=${encodeURIComponent("Hallo! Ich interessiere mich für eine Anfrage bei Velvet Party Creations.")}`}
                  variant="whatsapp"
                  external
                  className="mt-5 w-full"
                >
                  WhatsApp öffnen
                </Button>
              </div>

              <div className="space-y-4 rounded-3xl bg-blush/40 p-8">
                <div className="flex items-center gap-3 text-dark">
                  <svg className="h-5 w-5 text-taupe" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm font-medium">{SITE.location}</span>
                </div>
                <div className="flex items-center gap-3 text-dark">
                  <svg className="h-5 w-5 text-taupe" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href={`mailto:${SITE.email}`} className="text-sm font-medium transition-colors hover:text-taupe">
                    {SITE.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-dark">
                  <svg className="h-5 w-5 text-taupe" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium transition-colors hover:text-taupe"
                  >
                    @velvetpartycreations
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15} className="lg:col-span-3">
            {submitted ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-3xl bg-blush/30 p-10 text-center">
                <span className="text-5xl">✨</span>
                <h3 className="mt-4 font-display text-2xl text-dark">
                  Vielen Dank für Ihre Anfrage!
                </h3>
                <p className="mt-2 max-w-md text-taupe">
                  Wir haben Ihre Nachricht erhalten und melden uns so schnell
                  wie möglich persönlich bei Ihnen.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="secondary"
                  className="mt-8"
                >
                  Neue Anfrage senden
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl bg-white p-8 shadow-xl shadow-blush/20 sm:p-10"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-dark">
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-xl border border-rose-beige/60 bg-cream/50 px-4 py-3 text-sm text-dark transition-colors outline-none focus:border-dusty-rose focus:ring-2 focus:ring-dusty-rose/20"
                      placeholder="Ihr Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-dark">
                      Telefonnummer *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full rounded-xl border border-rose-beige/60 bg-cream/50 px-4 py-3 text-sm text-dark transition-colors outline-none focus:border-dusty-rose focus:ring-2 focus:ring-dusty-rose/20"
                      placeholder="+41 79 ..."
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-dark">
                      E-Mail *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-xl border border-rose-beige/60 bg-cream/50 px-4 py-3 text-sm text-dark transition-colors outline-none focus:border-dusty-rose focus:ring-2 focus:ring-dusty-rose/20"
                      placeholder="ihre@email.ch"
                    />
                  </div>
                  <div>
                    <label htmlFor="occasion" className="mb-1.5 block text-sm font-medium text-dark">
                      Anlass *
                    </label>
                    <select
                      id="occasion"
                      name="occasion"
                      required
                      className="w-full rounded-xl border border-rose-beige/60 bg-cream/50 px-4 py-3 text-sm text-dark transition-colors outline-none focus:border-dusty-rose focus:ring-2 focus:ring-dusty-rose/20"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Bitte wählen
                      </option>
                      {occasions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-dark">
                    Gewünschtes Datum
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    className="w-full rounded-xl border border-rose-beige/60 bg-cream/50 px-4 py-3 text-sm text-dark transition-colors outline-none focus:border-dusty-rose focus:ring-2 focus:ring-dusty-rose/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-dark">
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-rose-beige/60 bg-cream/50 px-4 py-3 text-sm text-dark transition-colors outline-none focus:border-dusty-rose focus:ring-2 focus:ring-dusty-rose/20"
                    placeholder="Beschreiben Sie uns Ihre Wünsche, Ideen und besondere Anforderungen..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className={`w-full sm:w-auto ${loading ? "opacity-70" : ""}`}
                >
                  {loading ? "Wird gesendet..." : "Unverbindliche Anfrage senden"}
                </Button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
