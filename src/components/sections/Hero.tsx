"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/butterfly-cake.png"
          alt="Butterfly Dream Cake von Velvet Party Creations"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-20 pt-32 sm:px-8 sm:pb-28">
        <div className="max-w-2xl">
          <FadeIn delay={0.1}>
            <p className="mb-4 text-xs font-medium tracking-[0.3em] text-cream/80 uppercase">
              Dekoration • Events • Cakes
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="font-display text-4xl leading-[1.1] font-medium tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
              Unvergessliche Momente mit Velvet Party Creations
            </h1>
          </FadeIn>

          <FadeIn delay={0.35}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
              Individuelle Torten, kreative Dekorationen und liebevoll gestaltete
              Details für besondere Anlässe.
            </p>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="#kontakt" variant="secondary">
                Jetzt anfragen
              </Button>
              <Button href="#galerie" variant="outline">
                Galerie entdecken
              </Button>
            </div>
          </FadeIn>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <a href="#ueber-uns" aria-label="Nach unten scrollen" className="text-cream/60">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
