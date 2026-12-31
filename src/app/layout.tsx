import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://nebula-space-runner.vercel.app";
const TITLE = "Nebula Runner - Browser Space Arcade Game";
const DESCRIPTION =
  "Dodge asteroids, collect orbs and survive the void. A free endless space runner with physics controls, power-ups, combos and four difficulty tiers. No sign-up, plays offline.";
const SEVEN_WORDS = "Dodge asteroids, collect orbs, survive the void";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Nebula Runner",
  },
  description: DESCRIPTION,
  applicationName: "Nebula Runner",
  authors: [
    {
      name: "Muhammad Tanveer Abbas",
      url: "https://muhammadtanveerabbas.vercel.app",
    },
  ],
  creator: "Muhammad Tanveer Abbas",
  publisher: "Muhammad Tanveer Abbas",
  keywords: [
    "space runner game",
    "endless runner",
    "browser game",
    "arcade game",
    "asteroid game",
    "HTML5 canvas game",
    "play offline game",
  ],
  category: "games",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Nebula Runner",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `Nebula Runner: ${SEVEN_WORDS}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
    site: "@m_tanveerabbas",
    creator: "@m_tanveerabbas",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Nebula Runner",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Nebula Runner",
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Muhammad Tanveer Abbas",
      url: "https://muhammadtanveerabbas.vercel.app",
      sameAs: [
        "https://github.com/MuhammadTanveerAbbas",
        "https://linkedin.com/in/muhammadtanveerabbas",
        "https://x.com/m_tanveerabbas",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: "Nebula Runner",
      applicationCategory: "GameApplication",
      applicationSubCategory: "Endless space runner",
      operatingSystem: "Web",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og.png`,
      description: DESCRIPTION,
      author: { "@id": `${SITE_URL}/#person` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
