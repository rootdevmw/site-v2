import type { Metadata } from "next";
import Link from "next/link";
import { church } from "@/config/church";
import { withPublicMetadata } from "@/lib/seo";

export const metadata: Metadata = withPublicMetadata({
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy policy",
  description:
    "How Church of Christ at Red Cross collects, uses, shares and protects personal information through its website and church portal.",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="public-container public-section max-w-4xl">
      <p className="public-eyebrow">Your information</p>
      <h1 className="public-display mt-4 text-[clamp(2.5rem,5vw,4rem)] leading-tight">
        Privacy policy
      </h1>
      <p className="mt-4 text-sm text-[var(--public-muted)]">
        Last updated December 25, 2026
      </p>
      <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--public-muted)]">
        This policy explains how Church of Christ at Red Cross handles personal
        information when you visit our website, contact us, send a prayer
        request, let us know you are visiting, or use the church portal.
      </p>

      <div className="mt-10 max-w-3xl space-y-10 text-sm leading-7 sm:text-base">
        <section aria-labelledby="privacy-controller">
          <h2 id="privacy-controller" className="public-display text-2xl sm:text-3xl">
            Who is responsible
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            The church is responsible for information submitted through this
            website and portal. Contact us at{" "}
            <a className="underline underline-offset-4" href={`mailto:${church.email}`}>
              {church.email}
            </a>{" "}
            or visit us at {church.address} with questions or privacy requests.
          </p>
        </section>

        <section aria-labelledby="privacy-information">
          <h2 id="privacy-information" className="public-display text-2xl sm:text-3xl">
            Information we handle
          </h2>
          <ul className="mt-3 list-disc space-y-3 pl-6 text-[var(--public-muted)] marker:text-[var(--public-accent)]">
            <li>
              <strong className="text-[var(--public-ink)]">Visit details:</strong>{" "}
              your name and intended visit date, plus any contact details,
              group size, language preference, accessibility needs or message
              you choose to provide.
            </li>
            <li>
              <strong className="text-[var(--public-ink)]">Prayer requests:</strong>{" "}
              the request and category, who it concerns, and any optional name
              or contact details you provide. Requests you submit for the church
              are not published on the website. Choosing personal prayer keeps
              the text on your device; it is not sent to the church by this
              form.
            </li>
            <li>
              <strong className="text-[var(--public-ink)]">Portal accounts:</strong>{" "}
              your email address, password hash, account roles, linked church
              directory details, and records of account and administrative
              actions. Portal accounts are arranged by the church team rather
              than created through open public registration.
            </li>
            <li>
              <strong className="text-[var(--public-ink)]">Technical and security information:</strong>{" "}
              session and access information needed to operate the portal, plus
              limited server logs used to diagnose errors and protect accounts.
              Passwords and reset links are not stored in audit records as
              plain text.
            </li>
          </ul>
        </section>

        <section aria-labelledby="privacy-use">
          <h2 id="privacy-use" className="public-display text-2xl sm:text-3xl">
            How we use information
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            We use information to welcome visitors, respond to requests, share
            prayer requests with authorised church staff and the prayer team,
            provide invited portal access, manage church records, send account
            invitations and password links, and maintain the security and
            reliability of these services. We process information on lawful
            grounds that apply to the purpose, including responding to your
            request, managing an account, your consent where requested, and the
            church&apos;s legitimate interests in operating and protecting its
            services.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            We do not sell personal information. The current website does not
            connect its limited public interaction events to an external
            analytics service or advertising network.
          </p>
        </section>

        <section aria-labelledby="privacy-sharing">
          <h2 id="privacy-sharing" className="public-display text-2xl sm:text-3xl">
            Who may receive it
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Access inside the church is limited by staff responsibilities and
            portal roles. Shared prayer requests are available to authorised
            church staff and the prayer team. We use service providers to host
            and operate the website and to send email, including Google/Gmail
            when Gmail delivery is configured. Providers process information
            needed to perform those services and may process it outside Malawi.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            Some pages link to or embed third-party services, including Google
            Maps and YouTube. If you open or use those services, they may
            receive technical information from your browser under their own
            privacy terms. Their practices are not controlled by this policy.
          </p>
        </section>

        <section aria-labelledby="privacy-google-data">
          <h2 id="privacy-google-data" className="public-display text-2xl sm:text-3xl">
            Google data and Gmail delivery
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            If the church configures email delivery through Google&apos;s Gmail
            API, the portal uses the <code>gmail.send</code> permission for the
            church&apos;s authorised Gmail account. This permission lets the
            portal send messages from that account. The portal does not use
            Google APIs to retrieve or collect Gmail messages, contacts,
            calendar entries or Google profile data. The sending account is
            configured by the church; it is not discovered by reading the
            mailbox.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            The Gmail API is used to send account invitations, password reset
            messages, email delivery tests requested by an authorised user,
            and prayer request or completion notifications. Google receives
            the authorised sender address, recipient address, subject and
            message content needed to deliver each message. The intended
            recipients receive the email. We do not sell Google user data or
            use it for advertising, and do not share it for purposes unrelated
            to sending these church emails.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            The API server exchanges the church&apos;s OAuth refresh credential
            for short-lived access tokens and holds those access tokens in
            server memory while sending. The refresh credential stays in
            server configuration; neither credential is sent to a user&apos;s
            browser or written to application logs. The application does not
            retain Gmail message contents or message copies in its portal
            database. Its delivery logs may contain a recipient address and
            delivery status, but not the email body or OAuth credentials.
            Google handles the sent message under its Gmail account settings
            and privacy terms.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            Access tokens expire and are discarded from server memory. The
            church keeps the refresh credential only while Gmail API delivery
            is configured and can revoke it and remove it from server
            configuration when that delivery method is no longer needed. You
            can ask the church to correct or delete personal information we
            hold using the contact details below; copies of sent messages in
            Gmail are managed through the authorised church mailbox and
            Google&apos;s retention and deletion controls.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            This application does not use Google APIs or Google user data to
            develop or train AI or machine-learning models, or to create, edit
            or distribute AI-generated non-consensual intimate imagery (NCII).
          </p>
        </section>

        <section aria-labelledby="privacy-cookies">
          <h2 id="privacy-cookies" className="public-display text-2xl sm:text-3xl">
            Cookies and similar technology
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Signing in uses an essential session cookie so the portal can
            recognise your account. The portal also keeps a corresponding
            server-side session with an expiry. Logging out or changing a
            password ends active sessions. The site does not use advertising
            cookies.
          </p>
        </section>

        <section aria-labelledby="privacy-retention">
          <h2 id="privacy-retention" className="public-display text-2xl sm:text-3xl">
            Storage and retention
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            Information is stored in the church&apos;s website and portal systems
            and may also be processed by the providers described above. We
            keep records for as long as they are needed for the purposes in
            this policy, church administration, security, or legal obligations.
            Account sessions and password links expire; other record retention
            depends on the type of record and the church&apos;s continuing needs.
            Removing an account from active use may not remove records needed
            for audit or legal purposes.
          </p>
        </section>

        <section aria-labelledby="privacy-security">
          <h2 id="privacy-security" className="public-display text-2xl sm:text-3xl">
            Keeping information secure
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            We use measures such as role-based portal access, password hashing,
            expiring reset links, session controls and administrative audit
            records. No online service can guarantee absolute security. Please
            keep account credentials private and contact us if you think an
            account has been accessed without permission.
          </p>
        </section>

        <section aria-labelledby="privacy-rights">
          <h2 id="privacy-rights" className="public-display text-2xl sm:text-3xl">
            Your choices and rights
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            You may ask us about information we hold about you and, where
            applicable law provides, request access, correction, portability,
            deletion, restriction of processing or object to processing. If we
            rely on consent for a particular use, you may withdraw it; this
            does not affect processing already carried out lawfully. We may
            need to keep some records for church administration, security or
            legal obligations.
          </p>
          <p className="mt-3 text-[var(--public-muted)]">
            Contact us at{" "}
            <a className="underline underline-offset-4" href={`mailto:${church.email}`}>
              {church.email}
            </a>{" "}
            to make a request. You may also contact Malawi&apos;s Data
            Protection Authority at{" "}
            <a
              className="underline underline-offset-4"
              href="https://www.dpa.mw/"
              target="_blank"
              rel="noopener noreferrer"
            >
              dpa.mw
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="privacy-updates">
          <h2 id="privacy-updates" className="public-display text-2xl sm:text-3xl">
            Changes and questions
          </h2>
          <p className="mt-3 text-[var(--public-muted)]">
            We may update this policy when our services or practices change.
            The date at the top shows when this page was last updated. For
            questions, contact the church or read our{" "}
            <Link className="underline underline-offset-4" href="/terms-of-service">
              Terms of Service
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
