import { withPublicMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/public/seo/StructuredData";
import type { Metadata } from "next";
import { Sail2027Page } from "@/components/public/sail-2027/Sail2027Page";
import { sailEventStructuredData } from "@/lib/seo-entities";

export const metadata: Metadata = withPublicMetadata({
  title: {
    absolute: "SAIL 2027 Malawi | COMESA Hall, Blantyre | 26–28 March",
  },
  description:
    "Join SAIL 2027 at COMESA Hall, Blantyre, Malawi, 26–28 March 2027. Speak to the Mountain. Register individually or as a group by 31 December 2026.",
  alternates: { canonical: "/sail-2027" },
  openGraph: {
    title: "SAIL 2027 · COMESA Hall, Blantyre · 26–28 March 2027",
    description:
      "Speak to the Mountain — Mark 11:22–25. Register for the Southern Africa International Lectureship by 31 December 2026.",
    url: "/sail-2027",
    type: "website",
    images: [
      {
        url: "/social/sail-2027",
        width: 1200,
        height: 630,
        alt: "SAIL 2027, Church of Christ Malawi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAIL 2027 · Malawi",
    images: ["/social/sail-2027"],
  },
});

export default function Page() {
  return (
    <>
      <PageStructuredData
        path="/sail-2027"
        entity={sailEventStructuredData()}
      />
      <Sail2027Page />
    </>
  );
}
