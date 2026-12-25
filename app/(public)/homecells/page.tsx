import { withPublicMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/public/seo/StructuredData";
import type { Metadata } from "next";
import { GroupDirectory } from "@/components/public/groups/GroupDirectory";
import {
  readGroupFilters,
  type GroupSearchParams,
} from "@/lib/utils/public-groups";
export const metadata: Metadata = withPublicMetadata({
  alternates: { canonical: "/homecells" },
  title: "Homecells",
  description:
    "Find a homecell at Church of Christ at Red Cross in Blantyre. Explore groups and programs, learn about midweek prayers and ask the church team about joining.",
});
export default async function HomecellsPage({
  searchParams,
}: {
  searchParams: Promise<GroupSearchParams>;
}) {
  return (
    <>
      <PageStructuredData path="/homecells" />
      <GroupDirectory
        kind="homecell"
        filters={readGroupFilters(await searchParams)}
      />
    </>
  );
}
