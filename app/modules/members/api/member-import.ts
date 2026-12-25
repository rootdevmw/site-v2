import { api } from "@/lib/api/client";
import type { MemberFormValues } from "../types/member.types";

export type MemberImportPreviewRow = MemberFormValues & { issues: string[] };

export async function previewMemberImport(file: File) {
  const form = new FormData();
  form.append("file", file);
  const response = await api.post<{ data: MemberImportPreviewRow[] }>(
    "/members/import/preview",
    form,
    { timeout: 60000, silent: true },
  );
  return response.data.data;
}

export async function downloadMemberImportTemplate() {
  const response = await api.get<Blob>("/members/import/template", {
    responseType: "blob",
    timeout: 30000,
    silent: true,
  });
  return response.data;
}

export async function importMembers(file: File) {
  const form = new FormData();
  form.append("file", file);
  const response = await api.post<{
    data: { created: number; updated: number; skipped: number };
  }>("/members/import", form, { timeout: 120000, silent: true });
  return response.data.data;
}
