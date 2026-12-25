"use client";

import Link from "next/link";
import { FiArrowUpRight, FiEdit2 } from "react-icons/fi";
import { RecordActionDialog } from "@/components/records/RecordActionDialog";
import { RecordStatus } from "@/components/records/RecordLayout";
import type { DirectoryEntry } from "@/lib/utils/directory-records";
import { getPhoneHref, readableRecordLabel } from "@/lib/utils/record-details";

export function MemberDirectoryTable({
  records,
  onDelete,
  busy = false,
}: {
  records: DirectoryEntry[];
  onDelete: (id: string) => Promise<unknown>;
  busy?: boolean;
}) {
  return (
    <div className="member-table-shell">
      <div
        role="region"
        aria-label="Members table. Scroll horizontally to see all columns."
        tabIndex={0}
        className="member-table-scroll"
      >
        <table className="member-table">
          <caption className="sr-only">Member directory search results</caption>
          <thead>
            <tr>
              <th scope="col">Member</th>
              <th scope="col">Membership</th>
              <th scope="col">Contact</th>
              <th scope="col">Location</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((member) => {
              const href =
                "/dashboard/members/" + encodeURIComponent(member.id);
              const phoneHref = getPhoneHref(member.phone);
              const initials = member.name
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase();
              return (
                <tr key={member.id}>
                  <td>
                    <div className="member-table-person">
                      <span aria-hidden="true" className="member-table-avatar">
                        {initials || "?"}
                      </span>
                      <div className="min-w-0">
                        <Link className="member-table-name" href={href}>
                          {member.name}
                        </Link>
                        <p className="member-table-meta">
                          {member.memberNumber
                            ? "Member ID " + member.memberNumber
                            : "Member ID not recorded"}
                          <span aria-hidden="true"> | </span>
                          Profile #{member.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="member-table-membership">
                      <RecordStatus
                        tone={
                          member.status === "MEMBER" ? "positive" : "neutral"
                        }
                      >
                        {readableRecordLabel(member.status)}
                      </RecordStatus>
                      <span className="member-table-meta">
                        {member.prefix
                          ? readableRecordLabel(member.prefix)
                          : "Title not recorded"}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="member-table-contact">
                      {phoneHref ? (
                        <a href={phoneHref}>{member.phone}</a>
                      ) : (
                        <span className="directory-muted">
                          Phone not recorded
                        </span>
                      )}
                      {member.emailAddress ? (
                        <a href={"mailto:" + member.emailAddress}>
                          {member.emailAddress}
                        </a>
                      ) : (
                        <span className="directory-muted">
                          Email not recorded
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    {member.location || (
                      <span className="directory-muted">Not recorded</span>
                    )}
                  </td>
                  <td>
                    <div className="member-table-actions">
                      <Link
                        href={href}
                        className="member-table-open"
                        aria-label={"View " + member.name}
                      >
                        <FiArrowUpRight aria-hidden="true" />
                        View
                      </Link>
                      <Link
                        href={href + "/edit"}
                        className="member-table-edit"
                        aria-label={"Edit " + member.name}
                      >
                        <FiEdit2 aria-hidden="true" />
                        Edit
                      </Link>
                      <details className="member-table-more">
                        <summary>
                          More
                          <span className="sr-only">
                            {" "}
                            actions for {member.name}
                          </span>
                        </summary>
                        <div className="member-table-more-content">
                          <RecordActionDialog
                            secondary
                            actionKey={"members:" + member.id}
                            label="Delete member"
                            title={"Delete " + member.name + "?"}
                            description="Remove this member from the directory? Review related records before continuing."
                            confirmLabel="Delete member"
                            pendingLabel="Deleting member..."
                            successMessage="Deletion confirmed."
                            errorMessage="Deletion could not be confirmed. Review the refreshed directory before trying again."
                            busy={busy}
                            onConfirm={() => onDelete(member.id)}
                          />
                        </div>
                      </details>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
