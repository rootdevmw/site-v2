import Link from "next/link";
import { FiEdit2, FiPhone } from "react-icons/fi";
import type { MemberDetails } from "@/app/modules/members/utils/member-details";
import { formatChurchDate } from "@/lib/utils/church-date";
import { getPhoneHref, readableRecordLabel } from "@/lib/utils/record-details";
import { RecordAvatar } from "./RecordAvatar";
import { RecordField, RecordFields, RecordHeader, RecordPage, RecordRelatedList, RecordSection, RecordStatus } from "./RecordLayout";
import { RecordRichText } from "./RecordRichText";
import { RecordHistoryLink } from "./RecordHistoryLink";

export function MemberRecordView({ member }: { member: MemberDetails }) {
  const name = [member.firstName, member.middleName, member.lastName].filter(Boolean).join(" ").trim() || "Unnamed member";
  const initials = [member.firstName, member.lastName].map((part) => part?.trim().charAt(0)).filter(Boolean).join("").toUpperCase();
  const phoneHref = getPhoneHref(member.phone);
  return <RecordPage>
    <RecordHeader
      backHref="/dashboard/members" backLabel="Back to members" eyebrow="Member profile" title={name}
      description={[member.prefix && readableRecordLabel(member.prefix), member.location].filter(Boolean).join(" · ")}
      identity={<RecordAvatar name={name} initials={initials} imageUrl={member.imageUrl} />}
      badges={<RecordStatus tone={member.status === "MEMBER" ? "positive" : "info"}>{readableRecordLabel(member.status)}</RecordStatus>}
      actions={<Link href={"/dashboard/members/" + encodeURIComponent(member.id) + "/edit"} className="record-button record-button-primary"><FiEdit2 aria-hidden="true" />Edit profile</Link>}
    />
    <div className="record-columns mt-6">
      <div className="record-stack">
        <RecordSection title="Contact & location" description="Details recorded in the church directory.">
          <RecordFields>
            <RecordField label="Phone number">{phoneHref ? <a href={phoneHref}><FiPhone aria-hidden="true" /><span className="min-w-0 wrap-anywhere">{member.phone}</span></a> : member.phone}</RecordField>
            <RecordField label="E-mail address">{member.emailAddress}</RecordField>
            <RecordField label="Location">{member.location}</RecordField>
            <RecordField label="Postal address">{member.postalAddress}</RecordField>
            <RecordField label="Physical address">{member.physicalAddress}</RecordField>
          </RecordFields>
        </RecordSection>
        <RecordSection title="Member register details" description="Personal, household and church information from the member register.">
          <RecordFields>
            <RecordField label="ID">{member.memberNumber}</RecordField>
            <RecordField label="Date of birth known">{member.dateOfBirthKnown}</RecordField>
            <RecordField label="Date of birth">{member.dateOfBirthText}</RecordField>
            <RecordField label="Baptism date or year known">{member.baptismDateKnown}</RecordField>
            <RecordField label="Baptism date or year">{member.baptismDateText}</RecordField>
            <RecordField label="Marital status">{member.maritalStatus}</RecordField>
            <RecordField label="Names of own children">{member.ownChildren}</RecordField>
            <RecordField label="Names of dependent children">{member.dependentChildren}</RecordField>
            <RecordField label="Employment status">{member.employmentStatus}</RecordField>
            <RecordField label="Educational qualifications">{member.educationalQualifications}</RecordField>
            <RecordField label="Belongs to a home cell">{member.belongsToHomeCell}</RecordField>
            <RecordField label="Home cell affiliation">{member.homeCellAffiliation}</RecordField>
            <RecordField label="Last congregation before Redcross">{member.lastCongregation}</RecordField>
            <RecordField label="Date of joining known">{member.joinedChurchDateKnown}</RecordField>
            <RecordField label="Date added to Church of Christ">{member.joinedChurchDateText}</RecordField>
            <RecordField label="Home village">{member.homeVillage}</RecordField>
            <RecordField label="Home traditional authority">{member.traditionalAuthority}</RecordField>
            <RecordField label="Home district">{member.homeDistrict}</RecordField>
            <RecordField label="Next of kin">{member.nextOfKin}</RecordField>
            <RecordField label="Next of kin phone number(s)">{member.nextOfKinPhone}</RecordField>
            <RecordField label="Head of household">{member.householdHeadName}</RecordField>
            <RecordField label="Head of household is a member">{member.householdHeadIsMember}</RecordField>
            <RecordField label="Head of household phone">{member.householdHeadPhone}</RecordField>
          </RecordFields>
        </RecordSection>
        <RecordSection title="Church life">
          <RecordFields>
            <RecordField label="Church title">{readableRecordLabel(member.prefix)}</RecordField>
            <RecordField label="Baptism recorded">{member.isBaptized === undefined ? "Not recorded" : member.isBaptized ? "Yes" : "No"}</RecordField>
            {member.baptismDate && <RecordField label="Baptism date">{formatChurchDate(member.baptismDate, { day: "numeric", month: "long", year: "numeric" })}</RecordField>}
            <RecordField label="Added to directory" fallback="Creation date not recorded">{member.createdAt && formatChurchDate(member.createdAt, { day: "numeric", month: "long", year: "numeric" })}</RecordField>
          </RecordFields>
        </RecordSection>
        <RecordSection title="Biography">
          <RecordRichText content={member.bio} emptyMessage="No biography has been added. Use Edit profile to add a little about this person." />
        </RecordSection>
      </div>
      <aside className="record-stack record-aside" aria-label="Church connections">
        <RecordSection title="Homecell" description="A smaller community for fellowship and prayer.">
          <RecordRelatedList records={member.homecell ? [member.homecell] : []} baseHref="/dashboard/homecells" emptyMessage="No homecell is assigned to this profile." />
          {member.homecell?.location && <p className="record-empty mt-2 wrap-anywhere">{member.homecell.location}</p>}
        </RecordSection>
        <RecordSection title="Ministries" aside={<span>{member.ministries.length} assigned</span>}>
          <RecordRelatedList records={member.ministries} baseHref="/dashboard/ministries" emptyMessage="No ministry assignments are recorded. Update the profile to add an assignment." />
        </RecordSection>
        <RecordSection title="Directory reference"><RecordFields><RecordField label="Profile record ID">{member.id}</RecordField></RecordFields><RecordHistoryLink entity="Member" id={member.id} /></RecordSection>
      </aside>
    </div>
  </RecordPage>;
}
