"use client";

import { SERVICES } from "@/data/services";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

export function Services() {
  return (
    <section id="leistungen" className="bg-blush/30 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Unsere Leistungen"
          title="Massgeschneidert für jeden Anlass"
          subtitle="Kein fixes Sortiment – jede Kreation wird individuell nach Ihren Wünschen angefertigt."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-cream shadow-lg shadow-blush/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-dusty-rose/25">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-cream/90 text-xl shadow-md backdrop-blur-sm">
                    {service.icon}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-medium text-dark">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-taupe">
                    {service.description}
                  </p>
                  <a
                    href="#kontakt"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-dusty-rose transition-colors hover:text-taupe"
                  >
                    Anfrage stellen
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
