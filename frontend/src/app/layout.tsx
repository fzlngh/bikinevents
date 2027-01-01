import type { Metadata } from "next";
import "./globals.css";

const siteURL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bikinevents.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: "bikinevents.com — Mulai dari websitenya",
  description:
    "Bikinevents.com sedang membangun platform untuk membuat website, terutama website event, dengan komponen digital yang bisa dipakai terpisah.",
  openGraph: {
    title: "bikinevents.com — Mulai dari websitenya",
    description:
      "Rancang website event dan gunakan komponen digital sesuai kebutuhan. Part of the bikinevents.com ecosystem.",
    url: siteURL,
    siteName: "bikinevents.com",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
