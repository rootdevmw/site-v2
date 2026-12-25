import { withPublicMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/public/seo/StructuredData";
import type { Metadata } from "next";
import { ProgramDirectory } from "@/components/public/programs/ProgramDirectory";
import {
  readProgramFilters,
  type ProgramSearchParams,
} from "@/lib/utils/public-programs";
export const metadata: Metadata = withPublicMetadata({
  alternates: { canonical: "/programs" },
  title: "Programs",
  description:
    "Explore service and homecell programs at Church of Christ at Red Cross. Find dates, venues and the planned order of activities.",
});
export default async function PublicProgramsPage({
  searchParams,
}: {
  searchParams: Promise<ProgramSearchParams>;
}) {
  return (
    <>
      <PageStructuredData path="/programs" />
      <ProgramDirectory filters={readProgramFilters(await searchParams)} />
    </>
  );
}
