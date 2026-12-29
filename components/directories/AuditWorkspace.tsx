"use client";

import { useAuthStore } from "@/app/modules/auth/store/auth.store";
import { hasRequiredRole } from "@/lib/auth/roles";
import { AuditActivity } from "./AuditActivity";
import { AuditTabs } from "./AuditTabs";
import { AuditCatalog } from "./AuditCatalog";
import { DirectoryError } from "./DirectoryList";

export function AuditWorkspace({ view }: { view: "activity" | "records" }) {
  const actor = useAuthStore((state) => state.user);
  const permitted = hasRequiredRole(actor?.roles ?? [], ["ADMIN"]);

  if (!permitted)
    return <section className="record-page directory-page"><DirectoryError noun="history" error={{ response: { status: 403 } }} onRetry={() => {}} retrying={false} /></section>;

  return (
    <div className="audit-workspace">
      <AuditTabs view={view} />
      {view === "records" ? <AuditCatalog /> : <AuditActivity />}
    </div>
  );
}
