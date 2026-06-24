import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SITE } from "@/lib/constants";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Velvet Party Creations | Individuelle Torten & Eventgestaltung Zürich",
    template: "%s | Velvet Party Creations",
  },
  description:
    "Velvet Party Creations – Individuelle Torten, Zahlenkuchen, Dekorationen, Meterbrote und Eventgestaltung in Zürich & Umgebung. Handgemacht mit Liebe zum Detail.",
  keywords: [
    "Torten Zürich",
    "Zahlenkuchen",
    "Party Dekoration",
    "Meterbrot",
    "Baby Shower",
    "Kindergeburtstag",
    "Eventgestaltung",
    "Velvet Party Creations",
  ],
  authors: [{ name: "Velvet Party Creations" }],
  openGraph: {
    title: "Velvet Party Creations | Individuelle Torten & Events",
    description:
      "Individuelle Torten, kreative Dekorationen und liebevoll gestaltete Details für besondere Anlässe in Zürich & Umgebung.",
    locale: "de_CH",
    type: "website",
    siteName: "Velvet Party Creations",
    images: [
      {
        url: "/images/butterfly-cake.png",
        width: 1200,
        height: 630,
        alt: "Velvet Party Creations – Butterfly Dream Cake",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvet Party Creations",
    description:
      "Individuelle Torten, Dekorationen und Events – handgemacht in Zürich.",
    images: ["/images/butterfly-cake.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${dmSans.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
