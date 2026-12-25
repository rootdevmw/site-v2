import type { Metadata } from "next";
import Link from "next/link";
import { church } from "@/config/church";
import { withPublicMetadata } from "@/lib/seo";

export const metadata: Metadata = withPublicMetadata({
  alternates: { canonical: "/terms-of-service" },
  title: "Terms of service",
  description:
    "Terms for using the Church of Christ at Red Cross website and invitation-only church portal.",
});

export default function TermsOfServicePage() {
  return (
    <article className="public-container public-section max-w-4xl">
      <p className="public-eyebrow">Using this website</p>
      <h1 className="public-display mt-4 text-[clamp(2.5rem,5vw,4rem)] leading-tight">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-[var(--public-muted)]">
        Last updated December 25, 2026
      </p>
      <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--public-muted)]">
        These terms apply when you use the Church of Christ at Red Cross
        website and church portal. By using them, you agree to these terms. If
        you do not agree, please stop using the website or contact the church
        with your questions.
      </p>

      <div className="mt-10 max-w-3xl space-y-10 text-sm leading-7 sm:text-base">
        <section aria-labelledby="terms-website">
          <h2 id="terms-website" className="public-display text-2xl sm:text-3xl">
            Website information
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            The website shares information about the church, worship, events,
            messages and community activities. We aim to keep it accurate and
            current, but times, programmes, availability and other details may
            change. Contact the church to confirm information that affects
            your plans.
          </p>
        </section>

        <section aria-labelledby="terms-portal">
          <h2 id="terms-portal" className="public-display text-2xl sm:text-3xl">
            Church portal accounts
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Portal access is arranged by the church team and may be limited to
            invited users. Keep your sign-in details private, use the portal
            only for your authorised church responsibilities, and tell the
            church promptly if you suspect someone else has used your account.
            The church may change access when responsibilities change or when
            an account must be protected.
          </p>
        </section>

        <section aria-labelledby="terms-submissions">
          <h2 id="terms-submissions" className="public-display text-2xl sm:text-3xl">
            Forms and information you submit
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Submit information that is accurate to the best of your knowledge
            and that you are comfortable sharing. Do not include another
            person&apos;s private details unless you have permission or another
            lawful reason to do so. A prayer request marked for church sharing
            is sent to authorised church staff and the prayer team; it is not
            published on this website. A personal prayer choice stays in your
            browser and is not submitted.
          </p>
        </section>

        <section aria-labelledby="terms-acceptable-use">
          <h2 id="terms-acceptable-use" className="public-display text-2xl sm:text-3xl">
            Acceptable use
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Do not misuse the website or portal, attempt to access accounts or
            records without permission, interfere with the services, submit
            unlawful or harmful material, or use forms to send spam. We may
            restrict access where needed to protect people, records or the
            operation of the services.
          </p>
        </section>

        <section aria-labelledby="terms-content">
          <h2 id="terms-content" className="public-display text-2xl sm:text-3xl">
            Website content
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Unless a page says otherwise, website text, design and church
            materials belong to the church or are used with permission. You may
            view and share links to public pages for personal, non-commercial
            use. Ask the church before copying or republishing substantial
            material. Third-party names, videos, music and other materials
            remain subject to their owners&apos; terms and rights.
          </p>
        </section>

        <section aria-labelledby="terms-third-parties">
          <h2 id="terms-third-parties" className="public-display text-2xl sm:text-3xl">
            Third-party services
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            The website may link to or include services operated by others,
            such as maps, video and social platforms. Those services have their
            own terms and privacy practices. The church is not responsible for
            their availability or content.
          </p>
        </section>

        <section aria-labelledby="terms-availability">
          <h2 id="terms-availability" className="public-display text-2xl sm:text-3xl">
            Availability and responsibility
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            We work to keep the website and portal available and secure, but
            access may be interrupted for maintenance, technical problems or
            circumstances outside our control. To the extent permitted by
            applicable law, the website is provided without a guarantee that
            every page or service will always be available or error-free.
            Nothing in these terms limits rights or responsibilities that
            cannot lawfully be limited.
          </p>
        </section>

        <section aria-labelledby="terms-law">
          <h2 id="terms-law" className="public-display text-2xl sm:text-3xl">
            Changes and applicable law
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            We may update these terms when the website or portal changes. The
            date at the top shows when this page was last updated. These terms
            are governed by the laws applicable in Malawi, subject to any
            protections that must apply by law.
          </p>
        </section>

        <section aria-labelledby="terms-contact">
          <h2 id="terms-contact" className="public-display text-2xl sm:text-3xl">
            Contact the church
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            For questions about these terms, email{" "}
            <a className="underline underline-offset-4" href={`mailto:${church.email}`}>
              {church.email}
            </a>{" "}
            or visit us at {church.address}. See our{" "}
            <Link className="underline underline-offset-4" href="/privacy-policy">
              Privacy Policy
            </Link>{" "}
            to learn how we handle personal information.
          </p>
        </section>
      </div>
    </article>
  );
}
