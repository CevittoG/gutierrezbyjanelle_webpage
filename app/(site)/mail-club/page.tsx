import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { SiteMailClub } from "../_components/mail-club";

const pageDescription = `${siteConfig.mailClub.name}: a monthly stationery subscription with folded cards, envelopes, gift stickers and rotating hosting goodies, shipped across the US. Launching February 2027.`;
const pageTitle = `Stationery Mail Club | ${siteConfig.name}`;
const pageUrl = `${siteConfig.url}/mail-club`;

export const metadata: Metadata = {
  title: "Mail Club",
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    alternateLocale: siteConfig.alternateLocales,
    url: pageUrl,
    siteName: siteConfig.name,
    title: pageTitle,
    description: pageDescription,
    images: siteConfig.ogImages,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: siteConfig.twitterImages,
  },
};

export default function MailClubPage() {
  return <SiteMailClub />;
}
