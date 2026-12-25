"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useBulkCreateMembers } from "../hooks/useBulkCreateMembers";
import {
  downloadMemberImportTemplate,
  previewMemberImport,
  type MemberImportPreviewRow,
} from "../api/member-import";

function errorMessage(error: unknown) {
  if (error && typeof error === "object" && "response" in error) {
    const response = error.response;
    if (response && typeof response === "object" && "data" in response) {
      const data = response.data;
      if (data && typeof data === "object" && "errors" in data) {
        const errors = data.errors;
        if (errors && typeof errors === "object" && "message" in errors) {
          const message = errors.message;
          if (typeof message === "string") return message;
          if (Array.isArray(message)) return message.join(" ");
        }
      }
    }
  }
  return "The file could not be read. Check the workbook and try again.";
}

export function CsvMemberImport({
  onBusyChange,
}: { onBusyChange?: (busy: boolean) => void } = {}) {
  const router = useRouter();
  const [rows, setRows] = useState<MemberImportPreviewRow[]>([]);
  const [dragging, setDragging] = useState(false);
  const [reading, setReading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bulk = useBulkCreateMembers();
  const busy = reading || downloading || bulk.isPending;
  useEffect(() => {
    onBusyChange?.(busy);
  }, [busy, onBusyChange]);

  async function processFile(file: File) {
    setError("");
    setRows([]);
    setFileName(file.name);
    setSelectedFile(file);
    if (file.size > 10 * 1024 * 1024) {
      setError("Choose a workbook smaller than 10 MB.");
      return;
    }
    setReading(true);
    try {
      const preview = await previewMemberImport(file);
      setRows(preview);
      if (!preview.length)
        setError("No member rows were found. Add member details below the template headings and upload it again.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReading(false);
    }
  }

  async function downloadTemplate() {
    if (busy) return;
    setDownloading(true);
    setError("");
    try {
      const blob = await downloadMemberImportTemplate();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "church-member-template.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setDownloading(false);
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void processFile(file);
  }

  function handleDrop(event: React.DragEvent) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void processFile(file);
  }

  function reset() {
    setRows([]);
    setFileName("");
    setSelectedFile(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  const validRows = rows.filter((row) => row.issues.length === 0);
  function handleImport() {
    if (!selectedFile || !validRows.length) return;
    bulk.mutate(
      { file: selectedFile },
      { onSuccess: () => router.push("/dashboard/members") },
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-(--border-soft) bg-(--card-elevated) px-4 py-3 text-sm text-(--text-secondary) space-y-2">
        <p className="font-medium text-(--text-primary)">Church member register template</p>
        <p>
          Download the Excel template or upload this register as .xlsx or .csv. Keep the
          headings in row one. The import maps all 30 register columns into the member
          profile.
        </p>
        <p className="text-xs">
          ID is used to match an existing profile when it is filled in. If ID is blank,
          the importer matches the exact first, middle and last name when it is unique.
          Empty spreadsheet cells keep existing profile values.
        </p>
        <button
          type="button"
          onClick={() => void downloadTemplate()}
          disabled={busy}
          className="record-button record-button-secondary"
        >
          {downloading ? "Preparing template…" : "Download Excel template"}
        </button>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-10 cursor-pointer transition ${
          dragging
            ? "border-(--brand-border) bg-(--brand-soft)"
            : "border-(--border-soft) hover:border-(--brand-border)/50 hover:bg-(--hover-soft)"
        }`}
      >
        <svg className="h-9 w-9 text-(--text-secondary)" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
        <p className="text-sm text-(--text-secondary)">
          {reading ? "Reading member register…" : fileName || "Drop an .xlsx or .csv file here or click to browse"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          className="hidden"
          onChange={handleFileChange}
          disabled={busy}
        />
      </div>

      {error && <p role="alert" className="record-action-feedback text-red-800">{error}</p>}

      {rows.length > 0 && (
        <div role="region" aria-label="Member import preview" tabIndex={0} className="max-w-full overflow-x-auto overscroll-x-contain rounded-xl border border-(--border-soft)">
          <div className="grid min-w-[48rem] grid-cols-[0.8fr_1fr_1fr_1fr_1fr_1.5fr] gap-3 text-xs font-medium text-(--text-secondary) px-4 py-2 bg-(--card-elevated) border-b border-(--border-soft)">
            <span>ID</span><span>First name</span><span>Middle name</span><span>Last name</span><span>Phone</span><span>Issues</span>
          </div>
          <div className="min-w-[48rem] max-h-72 overflow-y-auto divide-y divide-(--border-soft)">
            {rows.map((row, index) => (
              <div key={index} className="grid grid-cols-[0.8fr_1fr_1fr_1fr_1fr_1.5fr] items-center gap-3 px-4 py-2.5 text-sm [&>span]:min-w-0 [&>span]:wrap-anywhere">
                <span>{row.memberNumber || "—"}</span>
                <span className={!row.firstName ? "text-red-400" : ""}>{row.firstName || "—"}</span>
                <span>{row.middleName || "—"}</span>
                <span className={!row.lastName ? "text-red-400" : ""}>{row.lastName || "—"}</span>
                <span>{row.phone || "—"}</span>
                <span>{row.issues.length === 0 ? <span className="text-xs text-green-400">Ready</span> : <span className="text-xs text-amber-400">{row.issues.join(" · ")}</span>}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {rows.length > 0 && (
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-(--text-secondary)">
            {validRows.length} of {rows.length} rows ready
            {rows.length - validRows.length > 0 && <span className="text-amber-400 ml-1">({rows.length - validRows.length} need correction)</span>}
          </span>
          <div className="flex flex-wrap gap-3 [&>button]:min-h-11">
            <button type="button" onClick={reset} disabled={busy} className="px-4 py-2 rounded-lg text-sm bg-(--card-elevated) text-(--text-primary) hover:bg-(--hover-soft) border border-(--border-soft) transition">Clear</button>
            <button type="button" disabled={!validRows.length || busy} onClick={handleImport} className="px-4 py-2 rounded-lg text-sm font-medium bg-(--brand-orange) text-(--brand-ink) hover:opacity-90 transition disabled:opacity-40">
              {bulk.isPending ? "Importing…" : `Import ${validRows.length} member${validRows.length === 1 ? "" : "s"}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
