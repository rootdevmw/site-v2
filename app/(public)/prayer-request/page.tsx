import { withPublicMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/public/seo/StructuredData";
import type { Metadata } from "next";
import Link from "next/link";
import { PrayerForm } from "@/components/public/PrayerForm";
import { church } from "@/config/church";
export const metadata: Metadata = withPublicMetadata({
  alternates: { canonical: "/prayer-request" },
  title: "Request prayer",
  description:
    "Share a prayer request with Church of Christ at Red Cross, or take a moment for personal prayer.",
});
export default function PrayerRequestPage() {
  return (
    <>
      <PageStructuredData path="/prayer-request" />
      <header className="public-container grid items-center gap-8 public-section-tight lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="public-eyebrow">Prayer and care</p>
          <h1 className="public-display mt-5 max-w-4xl text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.1]">
            You do not have to
            <br />
            carry it alone.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--public-muted)] sm:text-lg">
            Whatever this season holds, we would be glad to join you in prayer.
            Share a request with the church or take a quiet moment for personal
            prayer.
          </p>
        </div>
        <aside className="min-w-0 rounded-2xl bg-[var(--brand-soft)] p-6 sm:p-7">
          <h2 className="public-display text-2xl">Handled with care.</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--public-muted)]">
            Shared requests are available to authorised church staff and the
            prayer team. Please avoid including another person&apos;s private
            details without their permission.
          </p>
          <p className="mt-4 text-sm leading-7 text-[var(--public-muted)]">
            Choosing personal prayer keeps your words on this page without
            sending them to the church.
          </p>
          <Link href="#prayer-form" className="public-text-link mt-4">
            Share a prayer request
          </Link>
        </aside>
      </header>
      <section className="public-container grid items-start gap-8 public-section-end lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.45fr)] lg:gap-10">
        <div id="prayer-form" className="min-w-0 scroll-mt-32">
          <PrayerForm />
        </div>
        <aside className="min-w-0 space-y-7">
          <div>
            <h2 className="public-display text-2xl">Prefer a conversation?</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--public-muted)]">
              You are welcome to contact the church team directly.
            </p>
            <a href={church.phoneUrl} className="public-text-link mt-3">
              Call {church.phone}
            </a>
            <div>
              <Link href="/contact" className="public-text-link mt-2">
                Other ways to reach us
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
