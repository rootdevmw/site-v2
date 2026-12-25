import { unstable_cache } from "next/cache";
import { absoluteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";

const collections = [
  { endpoint: "content", path: "content" },
  { endpoint: "events", path: "events", period: "upcoming" },
  { endpoint: "events", path: "events", period: "past" },
  { endpoint: "programs", path: "programs", period: "upcoming" },
  { endpoint: "programs", path: "programs", period: "past" },
  { endpoint: "ministries", path: "ministries" },
  { endpoint: "homecells", path: "homecells" },
  { endpoint: "streams", path: "streams", period: "upcoming" },
  { endpoint: "streams", path: "streams", period: "past" },
  { endpoint: "publications", path: "publications" },
];
type Options = {
  baseUrl: string;
  fetcher?: typeof fetch;
  timeoutMs?: number;
  maximumPages?: number;
};
function identifier(value: unknown) {
  return (typeof value === "string" || typeof value === "number") &&
    String(value).trim() &&
    ![".", ".."].includes(String(value)) &&
    !/[\u0000-\u001f\u007f]/.test(String(value))
    ? encodeURIComponent(String(value))
    : null;
}
export async function discoverPublicPages({
  baseUrl,
  fetcher = fetch,
  timeoutMs = 8000,
  maximumPages = 1000,
}: Options): Promise<MetadataRoute.Sitemap> {
  if (!baseUrl)
    throw new Error(
      "Configure NEXT_PUBLIC_API_URL or SEO_API_URL before serving the sitemap.",
    );
  const results = await Promise.all(
    collections.map(async ({ endpoint, path, period }) => {
      const entries: MetadataRoute.Sitemap = [];
      let page = 1,
        pages = 1;
      do {
        const url = new URL(
          baseUrl.replace(/\/+$/, "") + "/public/" + endpoint,
        );
        url.searchParams.set("page", String(page));
        url.searchParams.set("limit", "50");
        if (period) url.searchParams.set("period", period);
        const response = await fetcher(url.href, {
          headers: { Accept: "application/json" },
          credentials: "omit",
          cache: "no-store",
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (!response.ok)
          throw new Error(
            `Public sitemap ${endpoint} page ${page} failed (${response.status}).`,
          );
        const result = await response.json();
        const meta = result?.meta;
        if (
          result?.success === false ||
          !Array.isArray(result?.data) ||
          !meta ||
          !Number.isSafeInteger(meta.total) ||
          meta.total < 0 ||
          !Number.isInteger(meta.limit) ||
          meta.limit < 1 ||
          meta.limit > 50 ||
          meta.page !== page ||
          !Number.isInteger(meta.totalPages) ||
          meta.totalPages !== Math.ceil(meta.total / meta.limit) ||
          result.data.length > meta.limit ||
          (meta.total > 0 &&
            page <= meta.totalPages &&
            result.data.length === 0)
        )
          throw new Error(
            `Public sitemap ${endpoint} returned invalid pagination.`,
          );
        pages = Math.max(1, meta.totalPages);
        if (pages > maximumPages)
          throw new Error(
            "Sitemap discovery exceeds SEO_SITEMAP_MAX_PAGES; configure sitemap splitting before expanding the limit.",
          );
        for (const record of result.data) {
          if (
            !record ||
            record.deletedAt ||
            (endpoint === "content" && record.status !== "Published")
          )
            continue;
          if (
            endpoint === "publications" &&
            (!record.publishedAt ||
              !Number.isFinite(Date.parse(record.publishedAt)) ||
              Date.parse(record.publishedAt) > Date.now())
          )
            continue;
          const rawId = endpoint === "publications" ? record.id : record.slug;
          const valid =
            endpoint === "publications"
              ? /^[0-9]+$/.test(String(rawId)) &&
                (typeof rawId !== "number" || Number.isSafeInteger(rawId))
              : typeof rawId === "string";
          const id = valid ? identifier(rawId) : null;
          if (id) entries.push({ url: absoluteUrl(`/${path}/${id}`) });
        }
        page++;
      } while (page <= pages);
      return entries;
    }),
  );
  const entries = [
    ...new Map(results.flat().map((entry) => [entry.url, entry])).values(),
  ];
  if (entries.length > 49986)
    throw new Error(
      "Public sitemap exceeds 50,000 URLs including landing pages; split the sitemap.",
    );
  return entries;
}
function positive(value: string | undefined, fallback: number) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
}
// Cache only a complete successful discovery. A failed refresh retains the previous good result.
export const loadPublicSitemap = unstable_cache(
  () =>
    discoverPublicPages({
      baseUrl: process.env.SEO_API_URL || process.env.NEXT_PUBLIC_API_URL || "",
      timeoutMs: positive(process.env.SEO_SITEMAP_TIMEOUT_MS, 8000),
      maximumPages: positive(process.env.SEO_SITEMAP_MAX_PAGES, 1000),
    }),
  [
    "public-sitemap-v1",
    process.env.SEO_API_URL || process.env.NEXT_PUBLIC_API_URL || "",
  ],
  { revalidate: 3600, tags: ["public-sitemap"] },
);
