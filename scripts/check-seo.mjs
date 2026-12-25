import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const base = new URL(
  process.argv[2] ||
    process.env.SEO_AUDIT_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://churchofchrist.mw",
);
const canonical = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://churchofchrist.mw",
);
if (
  !["http:", "https:"].includes(base.protocol) ||
  base.username ||
  base.password
)
  throw new Error("Use a public/local HTTP URL without credentials.");
const results = [];
function check(name, ok, detail) {
  results.push({ name, ok, ...(detail ? { detail } : {}) });
}
function attribute(tag, name) {
  return tag
    .match(new RegExp(`\\b${name}=["']([^"']*)["']`, "i"))?.[1]
    ?.replace(/&amp;/g, "&");
}
function meta(html, name) {
  return [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => [
      attribute(tag, "name") || attribute(tag, "property"),
      attribute(tag, "content"),
    ])
    .find(([key]) => key === name)?.[1];
}
async function request(path, options) {
  return fetch(new URL(path, base), {
    ...options,
    signal: AbortSignal.timeout(15000),
  });
}
for (const path of ["/", "/about", "/contact", "/sail-2027"]) {
  const response = await request(path);
  const html = await response.text();
  check(path + " status", response.status === 200, String(response.status));
  check(
    path + " title/description",
    /<title>[^<]+<\/title>/.test(html) && !!meta(html, "description"),
  );
  const href = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .find((tag) => attribute(tag, "rel") === "canonical");
  const canonicalHref = attribute(href || "", "href");
  check(
    path + " canonical",
    !!canonicalHref &&
      new URL(canonicalHref).href === new URL(path, canonical).href,
  );
  check(
    path + " one visible H1",
    (html.match(/<h1(?:\s|>)/g) || []).length === 1,
  );
  check(
    path + " sharing",
    !!meta(html, "og:image") && !!meta(html, "twitter:description"),
  );
  const graphs = [
    ...html.matchAll(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].flatMap(([, value]) => {
    const parsed = JSON.parse(value);
    return parsed["@graph"] || [parsed];
  });
  check(
    path + " structured data",
    graphs.some((node) => node["@type"] === "Church") &&
      graphs.some((node) => node["@type"] === "BreadcrumbList"),
  );
  if (path === "/sail-2027") {
    const event = graphs.find((node) => node["@type"] === "Event");
    check(
      "SAIL event facts",
      event?.location?.name === "COMESA Hall" &&
        event?.startDate === "2027-03-26" &&
        event?.endDate === "2027-03-28",
    );
    check(
      "SAIL share image",
      meta(html, "og:image")?.includes("/social/sail-2027"),
      meta(html, "og:image"),
    );
  }
}
for (const path of ["/social/church", "/social/sail-2027"]) {
  const response = await request(path),
    bytes = Buffer.from(await response.arrayBuffer());
  check(
    path + " image",
    response.ok &&
      response.headers.get("content-type")?.includes("image/png") &&
      bytes.length > 24 &&
      bytes.readUInt32BE(16) === 1200 &&
      bytes.readUInt32BE(20) === 630,
    `${response.status}; ${bytes.length} bytes`,
  );
}
const flyer = await request("/sail-2027/registration-flyer.pdf"),
  downloaded = Buffer.from(await flyer.arrayBuffer());
const source = await readFile(
  new URL("../public/sail-2027/registration-flyer.pdf", import.meta.url),
);
check(
  "flyer download matches new PDF",
  flyer.ok &&
    downloaded.subarray(0, 5).toString() === "%PDF-" &&
    createHash("sha256").update(downloaded).digest("hex") ===
      createHash("sha256").update(source).digest("hex"),
);
const robotsResponse = await request("/robots.txt"),
  robots = await robotsResponse.text();
check(
  "robots sitemap",
  robotsResponse.ok && robots.includes(canonical.origin + "/sitemap.xml"),
);
const sitemapResponse = await request("/sitemap.xml"),
  sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => url,
);
check(
  "sitemap valid and canonical",
  sitemapResponse.ok &&
    urls.length >= 14 &&
    new Set(urls).size === urls.length &&
    urls.every(
      (url) =>
        url.startsWith(canonical.origin + "/") &&
        !/\/(dashboard|login|register|api)(\/|$)/.test(url),
    ),
  `${sitemapResponse.status}; ${urls.length} URLs`,
);
const login = await request("/login");
check(
  "account pages noindex",
  /noindex/.test(meta(await login.text(), "robots") || ""),
);
console.log(
  JSON.stringify(
    {
      base: base.origin,
      passed: results.filter((result) => result.ok).length,
      total: results.length,
      results,
    },
    null,
    2,
  ),
);
if (results.some((result) => !result.ok)) process.exitCode = 1;
