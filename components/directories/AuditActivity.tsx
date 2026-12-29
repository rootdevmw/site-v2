"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiDownload, FiRefreshCw } from "react-icons/fi";
import type { AuditEntry } from "@/app/modules/audit/types/audit.types";
import { useAuditActivity } from "@/app/modules/audit/hooks/useAuditActivity";
import { useUsers } from "@/app/modules/users/hooks/useUsers";
import { getAuditEntity } from "@/config/audit-entities";
import { useAuthStore } from "@/app/modules/auth/store/auth.store";
import { hasRequiredRole } from "@/lib/auth/roles";
import { auditTimelineHref } from "@/lib/utils/access-lists";
import {
  formatAuditLabel,
  getAuditActor,
  getAuditDifferences,
} from "@/lib/utils/audit-records";
import { formatChurchDate } from "@/lib/utils/church-date";
import { DirectoryError, DirectoryLoading } from "./DirectoryList";

function teamMemberName(user: {
  email: string;
  member?: { firstName: string; lastName: string } | null;
}) {
  return [user.member?.firstName, user.member?.lastName]
    .filter(Boolean)
    .join(" ")
    .trim() || user.email;
}

function activityDetails(entry: AuditEntry) {
  const description = entry.description?.trim();
  if (description) return description;
  const changed = getAuditDifferences(entry.before, entry.after, entry.entity)
    .changed;
  if (changed.length)
    return "Changed: " + changed.slice(0, 5).map((field) => formatAuditLabel(field.key)).join(", ") + (changed.length > 5 ? `, and ${changed.length - 5} more` : "");
  const entity = getAuditEntity(entry.entity);
  return entry.entityId ? `${entity.label} #${entry.entityId}` : entity.label;
}

function csvValue(value: unknown) {
  return '"' + String(value ?? "").replace(/"/g, '""') + '"';
}

function downloadActivity(entries: AuditEntry[]) {
  const rows = [
    ["When (Malawi time)", "Team member", "Action", "Record", "Details"],
    ...entries.map((entry) => [
      formatChurchDate(entry.createdAt, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }) + " CAT",
      getAuditActor(entry),
      formatAuditLabel(entry.action),
      getAuditEntity(entry.entity).label + (entry.entityId ? " #" + entry.entityId : ""),
      activityDetails(entry),
    ]),
  ];
  const csv = rows.map((row) => row.map(csvValue).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "church-activity-log.csv";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function AuditActivity() {
  const actor = useAuthStore((state) => state.user);
  const permitted = hasRequiredRole(actor?.roles ?? [], ["ADMIN"]);
  const [actorId, setActorId] = useState("");
  const [limit, setLimit] = useState(300);
  const activity = useAuditActivity({ actorId, limit }, permitted);
  const users = useUsers({ page: 1, limit: 100 });
  const members = useMemo(
    () => [...(users.data?.data ?? [])].sort((a, b) => teamMemberName(a).localeCompare(teamMemberName(b))),
    [users.data?.data],
  );

  if (!permitted)
    return <section className="record-page directory-page"><DirectoryError noun="history" error={{ response: { status: 403 } }} onRetry={() => {}} retrying={false} /></section>;

  return (
    <section className="record-page directory-page" aria-labelledby="activity-title">
      <header className="directory-header">
        <div>
          <p className="record-eyebrow">Church records · Activity</p>
          <h1 id="activity-title" className="record-title">Activity log</h1>
          <p className="record-description">Administrator actions are recorded automatically. The portal cannot edit or delete this history.</p>
        </div>
        <div className="directory-header-actions">
          <button
            type="button"
            className="record-button record-button-secondary"
            disabled={!activity.data?.data.length}
            onClick={() => downloadActivity(activity.data?.data ?? [])}
          >
            <FiDownload aria-hidden="true" /> Export activity
          </button>
        </div>
      </header>

      <div className="audit-activity-shell">
        <div className="audit-activity-toolbar">
          <div className="audit-activity-controls">
            <label className="audit-activity-control" htmlFor="audit-team-member">
              <span>Team member</span>
              <select id="audit-team-member" className="record-input" value={actorId} onChange={(event) => setActorId(event.target.value)}>
                <option value="">Everyone</option>
                {members.map((user) => <option key={user.id} value={user.id}>{teamMemberName(user)}</option>)}
              </select>
            </label>
            <label className="audit-activity-control audit-activity-limit" htmlFor="audit-activity-limit">
              <span>Show</span>
              <select id="audit-activity-limit" className="record-input" value={limit} onChange={(event) => setLimit(Number(event.target.value))}>
                <option value={100}>Latest 100</option>
                <option value={300}>Latest 300</option>
              </select>
            </label>
          </div>
          <button type="button" className="audit-activity-refresh" aria-label="Refresh activity" title="Refresh activity" disabled={activity.isFetching} onClick={() => { void activity.refetch(); }}>
            <FiRefreshCw aria-hidden="true" className={activity.isFetching ? "animate-spin" : ""} />
          </button>
        </div>

        <div className="audit-activity-table-scroll">
          {activity.isPending ? <DirectoryLoading label="Loading activity…" /> : activity.isError ? <DirectoryError noun="activity" error={activity.error} onRetry={() => { void activity.refetch(); }} retrying={activity.isFetching} /> : activity.data && (
            activity.data.data.length ? (
              <table className="audit-activity-table">
                <caption className="sr-only">Latest administrator activity</caption>
                <thead>
                  <tr><th scope="col">When · Malawi time</th><th scope="col">Team member</th><th scope="col">Action</th><th scope="col">Details</th></tr>
                </thead>
                <tbody>
                  {activity.data.data.map((entry) => {
                    const href = auditTimelineHref(entry);
                    const actorUserId = entry.user?.id || entry.userId;
                    const entity = getAuditEntity(entry.entity);
                    return (
                      <tr key={entry.id}>
                        <td className="audit-activity-time"><time dateTime={entry.createdAt}>{formatChurchDate(entry.createdAt, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })}</time></td>
                        <td><span className="audit-activity-actor">{getAuditActor(entry)}</span></td>
                        <td>
                          {href ? <Link className="audit-activity-action" href={href}>{formatAuditLabel(entry.action)}</Link> : <span className="audit-activity-action">{formatAuditLabel(entry.action)}</span>}
                          <span className="audit-activity-record">{entity.label}{entry.entityId ? " #" + entry.entityId : entry.protectedFields ? " · ID protected" : ""}</span>
                        </td>
                        <td className="audit-activity-detail">{activityDetails(entry)}{actorUserId && !entry.user?.member && <span className="audit-activity-account">Account #{actorUserId}</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="directory-message audit-activity-empty"><h2>No activity recorded yet</h2><p>Administrator actions will appear here as they are recorded.</p></div>
            )
          )}
        </div>
      </div>
      {activity.data && <p className="audit-activity-count">Showing {activity.data.data.length} of {activity.data.meta.total} recorded {activity.data.meta.total === 1 ? "action" : "actions"}{actorId ? " for this team member" : ""}. All times use Malawi time (CAT).</p>}
    </section>
  );
}
