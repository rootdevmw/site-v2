import Link from "next/link";

export function AuditTabs({ view }: { view: "activity" | "records" }) {
  return (
    <nav className="audit-tabs" aria-label="Audit views">
      <Link href="/dashboard/audit" aria-current={view === "activity" ? "page" : undefined}>
        Activity log
      </Link>
      <Link href="/dashboard/audit?view=records" aria-current={view === "records" ? "page" : undefined}>
        Record history
      </Link>
    </nav>
  );
}
