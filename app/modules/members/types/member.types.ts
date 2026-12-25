import { z } from "zod";
import { memberPrefixes } from "@/lib/utils/member-titles";

export const memberSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(191),
  middleName: z.string().trim().max(191).optional(),
  lastName: z.string().trim().min(1, "Last name is required").max(191),
  memberNumber: z.string().trim().max(100).optional(),
  phone: z.string().trim().max(191).optional(),
  emailAddress: z.string().trim().max(191).optional(),
  postalAddress: z.string().trim().max(5000).optional(),
  physicalAddress: z.string().trim().max(5000).optional(),
  dateOfBirthKnown: z.string().trim().max(50).optional(),
  dateOfBirthText: z.string().trim().max(100).optional(),
  baptismDateKnown: z.string().trim().max(50).optional(),
  baptismDateText: z.string().trim().max(100).optional(),
  maritalStatus: z.string().trim().max(191).optional(),
  ownChildren: z.string().trim().max(5000).optional(),
  dependentChildren: z.string().trim().max(5000).optional(),
  employmentStatus: z.string().trim().max(191).optional(),
  educationalQualifications: z.string().trim().max(5000).optional(),
  belongsToHomeCell: z.string().trim().max(50).optional(),
  homeCellAffiliation: z.string().trim().max(191).optional(),
  lastCongregation: z.string().trim().max(191).optional(),
  joinedChurchDateKnown: z.string().trim().max(50).optional(),
  joinedChurchDateText: z.string().trim().max(100).optional(),
  homeVillage: z.string().trim().max(191).optional(),
  traditionalAuthority: z.string().trim().max(191).optional(),
  homeDistrict: z.string().trim().max(191).optional(),
  nextOfKin: z.string().trim().max(191).optional(),
  nextOfKinPhone: z.string().trim().max(191).optional(),
  householdHeadName: z.string().trim().max(191).optional(),
  householdHeadIsMember: z.string().trim().max(50).optional(),
  householdHeadPhone: z.string().trim().max(191).optional(),
  status: z.enum(["VISITOR", "MEMBER"]),
  prefix: z.union([z.enum(memberPrefixes), z.literal("")]),
  isBaptized: z.boolean().optional(),
  location: z.string().trim().max(191).optional(),
  homecellId: z.string().optional(),
  ministryIds: z.array(z.string()).optional(),
  baptismDate: z.string().optional(),
  bio: z.string().refine((value) => new TextEncoder().encode(value).byteLength <= 65535, "The biography is too long. Shorten it before saving.").optional(),
  imageUrl: z.string().max(191).optional(),
}).superRefine((values, context) => {
  if (values.baptismDate) {
    const date = new Date(values.baptismDate + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.baptismDate) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== values.baptismDate) context.addIssue({ code: "custom", path: ["baptismDate"], message: "Choose a valid calendar date." });
  }
});

export type MemberFormValues = z.infer<typeof memberSchema>;

export type Member = {
  id: string;
  memberNumber?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  phone?: string;
  emailAddress?: string;
  postalAddress?: string;
  physicalAddress?: string;
  dateOfBirthKnown?: string;
  dateOfBirthText?: string;
  baptismDateKnown?: string;
  baptismDateText?: string;
  maritalStatus?: string;
  ownChildren?: string;
  dependentChildren?: string;
  employmentStatus?: string;
  educationalQualifications?: string;
  belongsToHomeCell?: string;
  homeCellAffiliation?: string;
  lastCongregation?: string;
  joinedChurchDateKnown?: string;
  joinedChurchDateText?: string;
  homeVillage?: string;
  traditionalAuthority?: string;
  homeDistrict?: string;
  nextOfKin?: string;
  nextOfKinPhone?: string;
  householdHeadName?: string;
  householdHeadIsMember?: string;
  householdHeadPhone?: string;
  status?: string;
  prefix?: string;
  location?: string;
  isBaptized?: boolean;
  baptismDate?: string;
  bio?: string;
  imageUrl?: string | null;
};
