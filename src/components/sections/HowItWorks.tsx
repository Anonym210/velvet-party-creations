import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Anfrage senden",
    description:
      "Teilen Sie uns Ihre Ideen, den Anlass und Ihre Wünsche über unser Kontaktformular oder WhatsApp mit.",
  },
  {
    number: "02",
    title: "Wünsche besprechen",
    description:
      "In einem persönlichen Gespräch klären wir alle Details – Design, Grösse, Geschmack und Termin.",
  },
  {
    number: "03",
    title: "Individuelles Angebot erhalten",
    description:
      "Sie erhalten ein massgeschneidertes, unverbindliches Angebot für Ihre einzigartige Kreation.",
  },
  {
    number: "04",
    title: "Lieferung oder Abholung",
    description:
      "Ihre Bestellung wird liebevoll fertiggestellt und zur vereinbarten Zeit geliefert oder abgeholt.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-rose-beige/20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="So funktioniert es"
          title="In vier einfachen Schritten"
          subtitle="Von der ersten Idee bis zur fertigen Kreation – unkompliziert und persönlich."
        />

        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-12 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-dusty-rose/50 to-transparent lg:block" />

          {steps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 0.1}>
              <div className="relative text-center">
                <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-cream shadow-lg shadow-blush/30 ring-4 ring-rose-beige/30">
                  <span className="font-display text-2xl font-medium text-taupe">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-dark">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
