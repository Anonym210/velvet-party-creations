import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

export function About() {
  return (
    <section id="ueber-uns" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Über uns"
          title="Mit Leidenschaft für besondere Momente"
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn direction="left">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-blush/40">
              <Image
                src="/images/logo.png"
                alt="Velvet Party Creations Logo"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-rose-beige/30 ring-inset" />
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-taupe">
                Velvet Party Creations gestaltet besondere Momente mit viel
                Leidenschaft und Liebe zum Detail. Jede Torte, Dekoration und
                Bestellung wird individuell nach den Wünschen der Kundinnen und
                Kunden umgesetzt.
              </p>
              <p className="text-lg leading-relaxed text-taupe">
                Unser Ziel ist es, einzigartige Erinnerungen für jeden Anlass zu
                schaffen – ob Geburtstag, Baby Shower, Firmenanlass oder
                Familienfeier.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  "Individuelle Anfertigungen",
                  "Persönliche Beratung",
                  "Liebe zum Detail",
                  "Hochwertige Handarbeit",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-2xl bg-blush/40 px-4 py-3"
                  >
                    <span className="mt-0.5 text-dusty-rose">✦</span>
                    <span className="text-sm font-medium text-dark">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
