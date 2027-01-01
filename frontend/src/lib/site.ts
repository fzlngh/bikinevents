export const siteURL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bikinevents.com"
).replace(/\/+$/, "");

export const siteName = "bikinevents";

export const siteTitle = "bikinevents — Custom Websites, Components & Invitations";

export const siteDescription =
  "Bikinevents membangun website custom, website event, undangan digital, dan komponen web mandiri seperti countdown Waktunya. Mulai dari satu halaman acara.";

export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "bikinevents — Event & Website Builder untuk momenmu",
};
