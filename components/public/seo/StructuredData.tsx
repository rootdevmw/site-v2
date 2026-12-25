import { breadcrumbs, serializeJsonLd } from "@/lib/seo";

export function StructuredData({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
export function PageStructuredData({
  path,
  title,
  parent,
  entity,
}: {
  path: string;
  title?: string;
  parent?: string;
  entity?: Record<string, unknown>;
}) {
  return (
    <StructuredData
      data={{
        "@context": "https://schema.org",
        "@graph": [
          breadcrumbs(path, title, parent),
          ...(entity ? [entity] : []),
        ],
      }}
    />
  );
}
