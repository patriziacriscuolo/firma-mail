import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GRAAL Club & Restaurant | Venue per Eventi e Cene Aziendali – Nocera Inferiore",
  description:
    "GRAAL Club & Restaurant: venue esclusivo per eventi aziendali, cene di lavoro, compleanni, anniversari e feste private a Nocera Inferiore. Richiedi il tuo preventivo.",
  keywords: [
    "ristorante eventi Nocera Inferiore",
    "venue eventi aziendali Salerno",
    "cene aziendali Nocera Inferiore",
    "compleanno 18 anni ristorante",
    "anniversario matrimonio ristorante",
    "feste private Nocera Inferiore",
    "GRAAL club restaurant",
    "sala eventi privati Salerno",
    "location eventi corporate",
  ],
  authors: [{ name: "GRAAL Club & Restaurant" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://graalrestaurant.it",
    siteName: "GRAAL Club & Restaurant",
    title: "GRAAL Club & Restaurant | Venue Esclusivo per Eventi e Cene Aziendali",
    description:
      "Trasforma ogni occasione in un evento indimenticabile. Spazi privati eleganti, menu personalizzati e pianificazione dedicata a Nocera Inferiore.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "GRAAL Club & Restaurant – Sala eventi elegante",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GRAAL Club & Restaurant | Venue per Eventi Privati",
    description:
      "Venue esclusivo per eventi aziendali, compleanni, anniversari e feste private a Nocera Inferiore.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Restaurant",
                name: "GRAAL Club & Restaurant",
                description:
                  "Venue esclusivo per eventi privati, cene aziendali e celebrazioni a Nocera Inferiore",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Via Sant'Angelo in Grotta 3",
                  addressLocality: "Nocera Inferiore",
                  addressRegion: "SA",
                  addressCountry: "IT",
                },
                telephone: "+39 338 41 36 306",
                servesCuisine: ["Italian", "Mediterranean"],
                priceRange: "€€€",
              },
              {
                "@context": "https://schema.org",
                "@type": "EventVenue",
                name: "GRAAL Club & Restaurant",
                description:
                  "Venue esclusivo per eventi aziendali, compleanni, anniversari e celebrazioni private",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Via Sant'Angelo in Grotta 3",
                  addressLocality: "Nocera Inferiore",
                  addressRegion: "SA",
                  addressCountry: "IT",
                },
                telephone: "+39 338 41 36 306",
              },
            ]),
          }}
        />
      </head>
      <body className="antialiased bg-charcoal text-warm-white">{children}</body>
    </html>
  );
}
