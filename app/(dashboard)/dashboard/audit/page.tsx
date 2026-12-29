import { AuditWorkspace } from "@/components/directories/AuditWorkspace";

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const { view } = await searchParams;
  return <AuditWorkspace view={view === "records" ? "records" : "activity"} />;
}
