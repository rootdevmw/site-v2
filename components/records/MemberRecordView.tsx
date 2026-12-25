import Link from "next/link";
import { FiEdit2, FiMail, FiPhone } from "react-icons/fi";
import type { ReactNode } from "react";
import type { MemberDetails } from "@/app/modules/members/utils/member-details";
import { formatChurchDate } from "@/lib/utils/church-date";
import { getPhoneHref, readableRecordLabel } from "@/lib/utils/record-details";
import { RecordAvatar } from "./RecordAvatar";
import {
  RecordField,
  RecordFields,
  RecordHeader,
  RecordPage,
  RecordRelatedList,
  RecordSection,
  RecordStatus,
} from "./RecordLayout";
import { RecordRichText } from "./RecordRichText";
import { RecordHistoryLink } from "./RecordHistoryLink";

type MemberDetailField = { label: string; value: ReactNode };

function MemberDetailTable({
  fields,
  emptyMessage,
}: {
  fields: MemberDetailField[];
  emptyMessage?: string;
}) {
  const populated = fields.filter(
    ({ value }) => value !== null && value !== undefined && value !== "",
  );
  if (!populated.length) {
    return emptyMessage ? <p className="record-empty">{emptyMessage}</p> : null;
  }

  return (
    <dl className="member-detail-table">
      {populated.map(({ label, value }) => (
        <div className="member-detail-row" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function MemberDetailGroup({
  title,
  fields,
  wide = false,
}: {
  title: string;
  fields: MemberDetailField[];
  wide?: boolean;
}) {
  const populated = fields.some(
    ({ value }) => value !== null && value !== undefined && value !== "",
  );
  if (!populated) return null;

  return (
    <section
      className={
        "member-detail-group" + (wide ? " member-detail-group-wide" : "")
      }
      aria-label={title}
    >
      <h3>{title}</h3>
      <MemberDetailTable fields={fields} />
    </section>
  );
}

export function MemberRecordView({ member }: { member: MemberDetails }) {
  const name =
    [member.firstName, member.middleName, member.lastName]
      .filter(Boolean)
      .join(" ")
      .trim() || "Unnamed member";
  const initials = [member.firstName, member.lastName]
    .map((part) => part?.trim().charAt(0))
    .filter(Boolean)
    .join("")
    .toUpperCase();
  const phoneHref = getPhoneHref(member.phone);
  const details = [
    {
      title: "Personal details",
      fields: [
        { label: "Date of birth known", value: member.dateOfBirthKnown },
        { label: "Date of birth", value: member.dateOfBirthText },
        { label: "Marital status", value: member.maritalStatus },
        { label: "Employment status", value: member.employmentStatus },
        {
          label: "Educational qualifications",
          value: member.educationalQualifications,
        },
        { label: "Names of own children", value: member.ownChildren },
        {
          label: "Names of dependent children",
          value: member.dependentChildren,
        },
      ],
    },
    {
      title: "Church history",
      fields: [
        {
          label: "Baptized",
          value:
            member.isBaptized === undefined
              ? ""
              : member.isBaptized
                ? "Yes"
                : "No",
        },
        { label: "Baptism date or year known", value: member.baptismDateKnown },
        { label: "Baptism date or year", value: member.baptismDateText },
        {
          label: "Baptism date",
          value: member.baptismDate
            ? formatChurchDate(member.baptismDate, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : "",
        },
        {
          label: "Last congregation before Redcross",
          value: member.lastCongregation,
        },
        { label: "Date of joining known", value: member.joinedChurchDateKnown },
        {
          label: "Date added to Church of Christ",
          value: member.joinedChurchDateText,
        },
        { label: "Belongs to a home cell", value: member.belongsToHomeCell },
        { label: "Home cell affiliation", value: member.homeCellAffiliation },
      ],
    },
    {
      title: "Home and household",
      fields: [
        { label: "Postal address", value: member.postalAddress },
        { label: "Physical address", value: member.physicalAddress },
        { label: "Home village", value: member.homeVillage },
        { label: "Traditional authority", value: member.traditionalAuthority },
        { label: "Home district", value: member.homeDistrict },
        { label: "Next of kin", value: member.nextOfKin },
        { label: "Next of kin phone", value: member.nextOfKinPhone },
        { label: "Head of household", value: member.householdHeadName },
        {
          label: "Head of household is a member",
          value: member.householdHeadIsMember,
        },
        { label: "Head of household phone", value: member.householdHeadPhone },
      ],
    },
  ];
  const hasRegisterDetails = details.some(({ fields }) =>
    fields.some(
      ({ value }) => value !== null && value !== undefined && value !== "",
    ),
  );

  return (
    <RecordPage>
      <RecordHeader
        backHref="/dashboard/members"
        backLabel="Back to members"
        eyebrow="Member profile"
        title={name}
        description={
          member.location ? "Directory location: " + member.location : undefined
        }
        identity={
          <RecordAvatar
            name={name}
            initials={initials}
            imageUrl={member.imageUrl}
          />
        }
        badges={
          <>
            <RecordStatus
              tone={member.status === "MEMBER" ? "positive" : "info"}
            >
              {readableRecordLabel(member.status)}
            </RecordStatus>
            {member.memberNumber && (
              <span className="record-tag">
                Member ID {member.memberNumber}
              </span>
            )}
            {member.prefix && (
              <span className="record-tag">
                {readableRecordLabel(member.prefix)}
              </span>
            )}
          </>
        }
        actions={
          <>
            {phoneHref && (
              <a
                href={phoneHref}
                className="record-button record-button-secondary"
              >
                <FiPhone aria-hidden="true" /> Call
              </a>
            )}
            {member.emailAddress && (
              <a
                href={"mailto:" + member.emailAddress}
                className="record-button record-button-secondary"
              >
                <FiMail aria-hidden="true" /> Email
              </a>
            )}
            <Link
              href={
                "/dashboard/members/" + encodeURIComponent(member.id) + "/edit"
              }
              className="record-button record-button-primary"
            >
              <FiEdit2 aria-hidden="true" /> Edit profile
            </Link>
          </>
        }
      />

      <div className="record-columns mt-6">
        <div className="record-stack">
          <RecordSection
            title="Contact details"
            description="Ways to reach this member and their directory location."
          >
            <MemberDetailTable
              fields={[
                {
                  label: "Phone number",
                  value: phoneHref ? (
                    <a href={phoneHref}>{member.phone}</a>
                  ) : (
                    member.phone
                  ),
                },
                {
                  label: "E-mail address",
                  value: member.emailAddress ? (
                    <a href={"mailto:" + member.emailAddress}>
                      {member.emailAddress}
                    </a>
                  ) : (
                    member.emailAddress
                  ),
                },
                { label: "Directory location", value: member.location },
              ]}
              emptyMessage="No contact details have been recorded yet."
            />
          </RecordSection>

          <RecordSection
            title="Member register"
            description="Personal, church, home and household details recorded for this member."
          >
            {hasRegisterDetails ? (
              <div className="member-detail-groups">
                {details.map(({ title, fields }) => (
                  <MemberDetailGroup
                    key={title}
                    title={title}
                    fields={fields}
                    wide={title === "Home and household"}
                  />
                ))}
              </div>
            ) : (
              <p className="record-empty">
                No member register details have been added yet. Use Edit profile
                to record them.
              </p>
            )}
          </RecordSection>

          <RecordSection title="Biography">
            <RecordRichText
              content={member.bio}
              emptyMessage="No biography has been added. Use Edit profile to add a little about this person."
            />
          </RecordSection>
        </div>

        <aside
          className="record-stack record-aside"
          aria-label="Church connections"
        >
          <RecordSection title="Homecell">
            <RecordRelatedList
              records={member.homecell ? [member.homecell] : []}
              baseHref="/dashboard/homecells"
              emptyMessage="No homecell is assigned to this profile."
            />
            {member.homecell?.location && (
              <p className="record-empty mt-2 wrap-anywhere">
                {member.homecell.location}
              </p>
            )}
          </RecordSection>
          <RecordSection
            title="Ministries"
            aside={<span>{member.ministries.length} assigned</span>}
          >
            <RecordRelatedList
              records={member.ministries}
              baseHref="/dashboard/ministries"
              emptyMessage="No ministry assignments are recorded."
            />
          </RecordSection>
          <RecordSection title="Profile record">
            <RecordFields>
              <RecordField label="Record ID">{member.id}</RecordField>
              <RecordField
                label="Added to directory"
                fallback="Creation date not recorded"
              >
                {member.createdAt &&
                  formatChurchDate(member.createdAt, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
              </RecordField>
            </RecordFields>
            <RecordHistoryLink entity="Member" id={member.id} />
          </RecordSection>
        </aside>
      </div>
    </RecordPage>
  );
}
