import type { Metadata } from "next";
import "./globals.css";
import { ogImage, siteDescription, siteName, siteTitle, siteURL } from "../lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteURL}/#organization`,
      name: siteName,
      url: siteURL,
      logo: {
        "@type": "ImageObject",
        url: `${siteURL}/logo.svg`,
      },
      description: siteDescription,
    },
    {
      "@type": "WebSite",
      "@id": `${siteURL}/#website`,
      url: siteURL,
      name: siteName,
      description: siteDescription,
      inLanguage: "id-ID",
      publisher: { "@id": `${siteURL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteURL}/#webpage`,
      url: siteURL,
      name: siteTitle,
      description: siteDescription,
      isPartOf: { "@id": `${siteURL}/#website` },
      about: { "@id": `${siteURL}/#organization` },
      inLanguage: "id-ID",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteURL}${ogImage.url}`,
        width: ogImage.width,
        height: ogImage.height,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: {
    default: siteTitle,
    template: "%s | bikinevents",
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "bikinevents",
    "jasa pembuatan website",
    "website custom",
    "website event",
    "undangan digital",
    "komponen website",
    "countdown event",
    "waktunya",
    "custom websites",
    "web components",
    "digital invitations",
  ],
  authors: [{ name: siteName, url: siteURL }],
  creator: siteName,
  publisher: siteName,
  category: "Web Development",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName,
    title: siteTitle,
    description:
      "Website custom, website event, undangan digital, dan komponen web mandiri dalam satu ekosistem. Mulai dari satu halaman acara.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description:
      "Website custom, website event, undangan digital, dan komponen web mandiri dalam satu ekosistem.",
    images: [
      {
        url: ogImage.url,
        alt: ogImage.alt,
        width: ogImage.width,
        height: ogImage.height,
      },
    ],
  },
  icons: {
    icon: [{ url: "/logo-mark.svg", type: "image/svg+xml" }],
    shortcut: ["/logo-mark.svg"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
