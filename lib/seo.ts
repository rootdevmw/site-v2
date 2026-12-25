import type { Metadata } from "next";
import { church } from "@/config/church";

export const socialImage = "/social/church";
export const publicPageNames: Record<string, string> = {
  "/": "Home",
  "/about": "About our church",
  "/plan-visit": "Plan your visit",
  "/contact": "Contact & directions",
  "/ministries": "Ministries",
  "/homecells": "Homecells",
  "/content": "Messages & articles",
  "/events": "Events",
  "/sail-2027": "SAIL 2027",
  "/programs": "Service programs",
  "/publications": "Publications",
  "/live": "Watch live",
  "/broadcasts": "Broadcast library",
  "/prayer-request": "Request prayer",
};
export function absoluteUrl(path: string) {
  return new URL(path, church.siteUrl).href;
}
export function withPublicMetadata(metadata: Metadata): Metadata {
  const value = metadata.title;
  const title =
    typeof value === "string"
      ? value
      : value && "absolute" in value
        ? value.absolute
        : value && "default" in value
          ? value.default
          : church.name;
  const canonical = metadata.alternates?.canonical;
  const path =
    typeof canonical === "string"
      ? canonical
      : canonical instanceof URL
        ? canonical.href
        : "/";
  const description =
    metadata.description ||
    "A New Testament church family in Blantyre, Malawi. Discover our faith, Sunday worship, messages and community.";
  const images = (metadata.openGraph &&
    "images" in metadata.openGraph &&
    metadata.openGraph.images) || [
    {
      url: socialImage,
      width: 1200,
      height: 630,
      alt: church.name + ", Blantyre, Malawi",
    },
  ];
  return {
    ...metadata,
    description,
    openGraph: {
      siteName: church.name,
      locale: "en_MW",
      type: "website",
      title,
      description,
      ...metadata.openGraph,
      url: absoluteUrl(path),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...metadata.twitter,
      images:
        (metadata.twitter &&
          "images" in metadata.twitter &&
          metadata.twitter.images) ||
        images,
    },
  };
}
export function breadcrumbs(path: string, title?: string, parent?: string) {
  const entries = [{ name: "Home", path: "/" }];
  if (parent && parent !== "/")
    entries.push({ name: publicPageNames[parent] || parent, path: parent });
  if (path !== "/")
    entries.push({ name: title || publicPageNames[path] || church.name, path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entry.name,
      item: absoluteUrl(entry.path),
    })),
  };
}
export function websiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: church.name,
        url: church.siteUrl,
        logo: absoluteUrl("/logos/round.png"),
        telephone: church.phoneUrl.replace("tel:", ""),
        email: church.email,
        location: { "@id": absoluteUrl("/#church") },
        sameAs: [church.youtubeUrl, church.tiktokUrl],
      },
      {
        "@type": "Church",
        "@id": absoluteUrl("/#church"),
        name: church.name,
        url: church.siteUrl,
        image: absoluteUrl("/images/worship.webp"),
        telephone: church.phoneUrl.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mahatma Road",
          addressLocality: "Blantyre",
          addressCountry: "MW",
        },
        hasMap: church.mapsUrl,
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: church.name,
        url: church.siteUrl,
        inLanguage: "en",
        publisher: { "@id": absoluteUrl("/#organization") },
      },
    ],
  };
}
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
export function isoDate(value: unknown) {
  return typeof value === "string" && Number.isFinite(Date.parse(value))
    ? new Date(value).toISOString()
    : undefined;
}
