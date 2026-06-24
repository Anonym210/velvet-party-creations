export type GalleryCategory =
  | "alle"
  | "torten"
  | "zahlenkuchen"
  | "kindergeburtstage"
  | "dekorationen"
  | "meterbrote"
  | "events";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  categories: Exclude<GalleryCategory, "alle">[];
  aspect: "tall" | "wide" | "square";
}

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "torten", label: "Torten" },
  { id: "zahlenkuchen", label: "Zahlenkuchen" },
  { id: "kindergeburtstage", label: "Kindergeburtstage" },
  { id: "dekorationen", label: "Dekorationen" },
  { id: "meterbrote", label: "Meterbrote" },
  { id: "events", label: "Events" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "butterfly-cake",
    src: "/images/butterfly-cake.png",
    alt: "Butterfly Dream Cake mit farbigen Schmetterlingsdekor",
    title: "Butterfly Dream Cake",
    categories: ["torten", "events"],
    aspect: "tall",
  },
  {
    id: "zahlenkuchen-18",
    src: "/images/zahlenkuchen-18.png",
    alt: "Handgemachter Zahlenkuchen 18 mit frischen Beeren",
    title: "Berry Sweet Eighteen",
    categories: ["zahlenkuchen", "events"],
    aspect: "square",
  },
  {
    id: "underwater-cake",
    src: "/images/underwater-cake.png",
    alt: "Unterwasser-Torte zum 4. Kindergeburtstag",
    title: "Unterwasser-Abenteuer",
    categories: ["torten", "kindergeburtstage"],
    aspect: "tall",
  },
  {
    id: "baby-boss-cake",
    src: "/images/baby-boss-cake.png",
    alt: "Baby Boss Torte zum ersten Geburtstag",
    title: "Baby Boss – 1. Geburtstag",
    categories: ["torten", "kindergeburtstage"],
    aspect: "square",
  },
  {
    id: "meterbrot",
    src: "/images/meterbrot.png",
    alt: "Herzhaftes Meterbrot frisch belegt",
    title: "Herzhaftes Meterbrot",
    categories: ["meterbrote"],
    aspect: "wide",
  },
  {
    id: "sweet-18",
    src: "/images/sweet-18-cake.png",
    alt: "Drip Cake zum 18. Geburtstag",
    title: "Sweet 18 Drip Cake",
    categories: ["torten", "events"],
    aspect: "tall",
  },
  {
    id: "tooth-cake",
    src: "/images/tooth-cake.png",
    alt: "Zahn-Torte für Baby First Teeth Feier",
    title: "Baby First Teeth",
    categories: ["torten", "kindergeburtstage"],
    aspect: "square",
  },
  {
    id: "gallery-overview",
    src: "/images/gallery-overview.png",
    alt: "Velvet Party Creations – Dekorationen und Events",
    title: "Dekorationen & Events",
    categories: ["dekorationen", "events"],
    aspect: "wide",
  },
];
