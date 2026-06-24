export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const SERVICES: Service[] = [
  {
    id: "torten",
    icon: "🎂",
    title: "Individuelle Torten auf Anfrage",
    description:
      "Jede Torte wird nach Ihren Wünschen gestaltet – von elegant bis verspielt, für jeden Geschmack und jeden Anlass.",
    image: "/images/butterfly-cake.png",
    imageAlt: "Individuelle Schmetterlingstorte",
  },
  {
    id: "zahlenkuchen",
    icon: "🍓",
    title: "Zahlenkuchen",
    description:
      "Handgemachte Zahlenkuchen mit frischen Beeren und feiner Creme – das perfekte Highlight für runde Geburtstage.",
    image: "/images/zahlenkuchen-18.png",
    imageAlt: "Zahlenkuchen mit Beeren",
  },
  {
    id: "meterbrote",
    icon: "🥪",
    title: "Meterbrote & Party-Sandwiches",
    description:
      "Frisch belegte Meterbrote und Party-Sandwiches – ideal für Feiern, Apéros und Firmenanlässe.",
    image: "/images/meterbrot.png",
    imageAlt: "Frisch belegtes Meterbrot",
  },
  {
    id: "dekorationen",
    icon: "🎈",
    title: "Dekorationen & Ballons",
    description:
      "Stilvolle Ballondekorationen und liebevolle Details, die Ihren Anlass in ein besonderes Erlebnis verwandeln.",
    image: "/images/gallery-overview.png",
    imageAlt: "Ballondekorationen und Party-Styling",
  },
  {
    id: "events",
    icon: "🎉",
    title: "Eventgestaltung",
    description:
      "Ganzheitliche Gestaltung Ihres Events – von der Konzeption bis zur liebevollen Umsetzung vor Ort.",
    image: "/images/sweet-18-cake.png",
    imageAlt: "Eventgestaltung mit Torte",
  },
  {
    id: "baby",
    icon: "👶",
    title: "Baby Shower & Kinderfeste",
    description:
      "Zauberhafte Kreationen für die kleinsten Gäste – Baby Showers, Kindergeburtstage und besondere Meilensteine.",
    image: "/images/tooth-cake.png",
    imageAlt: "Baby Shower Torte",
  },
];
