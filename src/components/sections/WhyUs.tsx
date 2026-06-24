import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";

const reasons = [
  {
    icon: "❤️",
    title: "Mit Liebe handgemacht",
    description: "Jede Kreation entsteht mit Hingabe und Sorgfalt von Hand.",
  },
  {
    icon: "🎨",
    title: "Individuelle Gestaltung",
    description: "Kein Standard – alles wird nach Ihren persönlichen Wünschen umgesetzt.",
  },
  {
    icon: "⭐",
    title: "Höchste Qualität",
    description: "Hochwertige Zutaten und feinste Handarbeit für ein Premium-Ergebnis.",
  },
  {
    icon: "📍",
    title: SITE.location,
    description: "Persönlicher Service in Zürich und der gesamten Umgebung.",
  },
  {
    icon: "🤝",
    title: "Persönliche Beratung",
    description: "Wir nehmen uns Zeit, Ihre Vision zu verstehen und umzusetzen.",
  },
  {
    icon: "🎉",
    title: "Perfekt für jeden Anlass",
    description: "Geburtstage, Baby Showers, Firmenfeiern und besondere Events.",
  },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 md:py-28">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-dusty-rose blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-rose-beige blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Warum Velvet Party Creations"
          title="Ihr Partner für unvergessliche Feiern"
          subtitle="Vertrauen Sie auf Erfahrung, Kreativität und eine persönliche Betreuung von der ersten Idee bis zur fertigen Kreation."
          light
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <FadeIn key={reason.title} delay={index * 0.08}>
              <div className="group h-full rounded-3xl border border-taupe/20 bg-cream/5 p-7 backdrop-blur-sm transition-all duration-500 hover:border-dusty-rose/40 hover:bg-cream/10">
                <span className="text-3xl">{reason.icon}</span>
                <h3 className="mt-4 font-display text-xl font-medium text-cream">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blush/80">
                  {reason.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
