import type { MetadataRoute } from "next";
import { church } from "@/config/church";
import { loadPublicSitemap } from "@/lib/public-api/sitemap";
// Discover records at request time so an API outage cannot break the website build.
export const dynamic = "force-dynamic";
const publicLandingPaths = [
  "/",
  "/about",
  "/plan-visit",
  "/contact",
  "/ministries",
  "/homecells",
  "/content",
  "/events",
  "/sail-2027",
  "/programs",
  "/publications",
  "/live",
  "/broadcasts",
  "/prayer-request",
  "/privacy-policy",
  "/terms-of-service",
];
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const landingPages: MetadataRoute.Sitemap = publicLandingPaths.map(
    (path) => ({
      url: new URL(path, church.siteUrl).href,
      changeFrequency: path === "/live" ? "daily" : "weekly",
      priority: path === "/" ? 1 : path === "/plan-visit" ? 0.9 : 0.7,
    }),
  );
  // Keep the core sitemap available if the API is temporarily unreachable.
  // Dynamic public records are included whenever discovery succeeds.
  let publicRecords: MetadataRoute.Sitemap = [];
  try {
    publicRecords = await loadPublicSitemap();
  } catch {
    // Landing pages still give crawlers useful URLs during an API outage.
  }
  return [...landingPages, ...publicRecords];
}
