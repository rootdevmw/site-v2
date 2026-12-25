import { church } from "@/config/church";
import { sail2027 as sail } from "@/config/sail-2027";
import { absoluteUrl, isoDate } from "./seo";
import type { PublicMessage } from "./utils/public-messages";
import { messageAttribution, messageHref } from "./utils/public-messages";
import {
  messageExcerpt,
  prepareMessageBody,
} from "./utils/public-message-body";

export function sailEventStructuredData() {
  return {
    "@type": "Event",
    "@id": absoluteUrl("/sail-2027#event"),
    name: "SAIL 2027 — Southern Africa International Lectureship",
    description: `${sail.theme} (${sail.themeReference}). Gather at ${sail.venue}, ${sail.town}, ${sail.country}, ${sail.dates}. Registration closes ${sail.deadline}.`,
    url: absoluteUrl("/sail-2027"),
    startDate: sail.startDate,
    endDate: sail.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [absoluteUrl(sail.flyerImage), absoluteUrl("/social/sail-2027")],
    location: {
      "@type": "Place",
      name: sail.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: sail.town,
        addressCountry: "MW",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Church of Christ Malawi",
      url: church.siteUrl,
    },
    offers: sail.fees.map((fee) => ({
      "@type": "Offer",
      name: fee.label,
      price: fee.price,
      priceCurrency: fee.priceCurrency,
      url: sail.registrationUrl,
    })),
  };
}
export function articleStructuredData(message: PublicMessage) {
  const author = messageAttribution(message);
  return {
    "@type": "Article",
    "@id": absoluteUrl(messageHref(message.slug) + "#article"),
    headline: message.title,
    description: messageExcerpt(prepareMessageBody(message.body).text, 250),
    mainEntityOfPage: absoluteUrl(messageHref(message.slug)),
    url: absoluteUrl(messageHref(message.slug)),
    datePublished: isoDate(message.publishedAt || message.createdAt),
    ...(author ? { author: { "@type": "Person", name: author } } : {}),
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en",
  };
}
