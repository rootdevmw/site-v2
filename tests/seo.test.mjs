import assert from "node:assert/strict";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { sourceLoader } from "./helpers/load-source.mjs";

const load = sourceLoader({ "next/cache": { unstable_cache: (fn) => fn } });
const { discoverPublicPages } = load("lib/public-api/sitemap.ts");
const { withPublicMetadata, serializeJsonLd, websiteStructuredData } =
  load("lib/seo.ts");

test("sitemap discovers every page and period, uses canonical identifiers and excludes unpublished records", async () => {
  const requests = [];
  const fetcher = async (href, options) => {
    const url = new URL(href),
      kind = url.pathname.split("/").at(-1),
      page = Number(url.searchParams.get("page"));
    requests.push(url);
    assert.equal(options.credentials, "omit");
    assert.ok(options.signal instanceof AbortSignal);
    assert.equal(url.searchParams.get("limit"), "50");
    const record = (index) => ({
      id: index,
      slug: `${kind}-${index}`,
      status: "Published",
    });
    const data =
      kind === "content"
        ? page === 1
          ? Array.from({ length: 50 }, (_, i) => record(i + 1))
          : [
              { ...record(51), slug: "faith & hope" },
              { ...record(52), status: "Draft" },
              { ...record(53), deletedAt: "2026-01-01" },
            ]
        : kind === "publications"
          ? [
              { id: 12, publishedAt: "2025-01-01T00:00:00Z" },
              { id: 13, publishedAt: "2099-01-01T00:00:00Z" },
            ]
          : [record(url.searchParams.get("period") === "past" ? 2 : 1)];
    return Response.json({
      success: true,
      data,
      meta: {
        page,
        limit: 50,
        total: kind === "content" ? 53 : data.length,
        totalPages: kind === "content" ? 2 : 1,
      },
    });
  };
  const entries = await discoverPublicPages({
    baseUrl: "https://api.example.test",
    fetcher,
  });
  const urls = entries.map((entry) => entry.url);
  assert.ok(
    urls.includes("https://churchofchrist.mw/content/faith%20%26%20hope"),
  );
  assert.ok(urls.includes("https://churchofchrist.mw/publications/12"));
  assert.ok(!urls.some((url) => /content-(52|53)|publications\/13/.test(url)));
  for (const kind of ["events", "programs", "streams"]) {
    assert.ok(urls.includes(`https://churchofchrist.mw/${kind}/${kind}-1`));
    assert.ok(urls.includes(`https://churchofchrist.mw/${kind}/${kind}-2`));
  }
  assert.equal(
    requests.filter((url) => url.pathname.endsWith("/content")).length,
    2,
  );
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(
    entries.every((entry) => !entry.lastModified),
    "schedule dates are not modification dates",
  );
  assert.ok(!urls.some((url) => /\?|dashboard|member|login/.test(url)));
});

test("sitemap failures and malformed pagination never publish a partial successful discovery", async () => {
  const empty = async (href) => {
    const url = new URL(href);
    return Response.json({
      success: true,
      data: [],
      meta: {
        page: Number(url.searchParams.get("page")),
        limit: 50,
        total: 0,
        totalPages: 0,
      },
    });
  };
  assert.deepEqual(
    await discoverPublicPages({
      baseUrl: "https://api.example.test",
      fetcher: empty,
    }),
    [],
  );
  await assert.rejects(
    discoverPublicPages({
      baseUrl: "https://api.example.test",
      fetcher: async () => new Response(null, { status: 503 }),
    }),
    /failed \(503\)/,
  );
  await assert.rejects(
    discoverPublicPages({
      baseUrl: "https://api.example.test",
      fetcher: async () =>
        Response.json({
          data: [],
          meta: { page: 1, limit: 50, total: 300, totalPages: 6 },
        }),
    }),
    /invalid pagination/,
  );
  await assert.rejects(
    discoverPublicPages({
      baseUrl: "https://api.example.test",
      maximumPages: 1,
      fetcher: async () =>
        Response.json({
          data: [{ id: 1, slug: "a", status: "Published" }],
          meta: { page: 1, limit: 50, total: 51, totalPages: 2 },
        }),
    }),
    /MAX_PAGES/,
  );
  await assert.rejects(
    discoverPublicPages({ baseUrl: "", fetcher: empty }),
    /Configure/,
  );
});

test("public metadata supplies canonical social previews and SAIL uses the confirmed event information", () => {
  const metadata = withPublicMetadata({
    title: "Contact the church",
    description: "Find directions in Blantyre.",
    alternates: { canonical: "/contact" },
  });
  assert.equal(metadata.openGraph.url, "https://churchofchrist.mw/contact");
  assert.equal(metadata.twitter.description, metadata.description);
  assert.equal(metadata.twitter.card, "summary_large_image");
  assert.equal(metadata.openGraph.images[0].url, "/social/church");
  const { sailEventStructuredData } = load("lib/seo-entities.ts");
  const event = sailEventStructuredData();
  assert.equal(event.startDate, "2027-03-26");
  assert.equal(event.endDate, "2027-03-28");
  assert.equal(event.location.name, "COMESA Hall");
  assert.equal(event.location.address.addressLocality, "Blantyre");
  assert.deepEqual(
    event.offers.map((offer) => [offer.price, offer.priceCurrency]),
    [
      [60000, "MWK"],
      [1000, "ZAR"],
    ],
  );
  assert.ok(
    !event.location.address.streetAddress,
    "the flyer does not give a street address",
  );
  assert.ok(
    websiteStructuredData()["@graph"].some(
      (node) => node["@type"] === "Church",
    ),
  );
});

test("structured data safely serializes editorial text and breadcrumbs use canonical paths", () => {
  const attack = '</script><script>alert("x")</script>';
  const encoded = serializeJsonLd({ name: attack });
  assert.ok(!encoded.includes("</script>"));
  assert.equal(JSON.parse(encoded).name, attack);
  const { PageStructuredData } = load(
    "components/public/seo/StructuredData.tsx",
  );
  const html = renderToStaticMarkup(
    React.createElement(PageStructuredData, {
      path: "/content/faith",
      title: attack,
      parent: "/content",
    }),
  );
  assert.equal((html.match(/<script/g) || []).length, 1);
  const data = JSON.parse(html.match(/>(.*)<\/script>/s)[1]);
  assert.deepEqual(
    data["@graph"][0].itemListElement.map((item) => item.item),
    [
      "https://churchofchrist.mw/",
      "https://churchofchrist.mw/content",
      "https://churchofchrist.mw/content/faith",
    ],
  );
});

test("www canonical redirect preserves paths and uses the configured preferred host", async () => {
  const config = load("next.config.ts").default;
  const [redirect] = await config.redirects();
  assert.equal(redirect.destination, "https://churchofchrist.mw/:path*");
  assert.equal(redirect.has[0].type, "host");
  assert.ok(
    new RegExp(`^${redirect.has[0].value}$`).test("www.churchofchrist.mw"),
  );
  assert.equal(redirect.permanent, true);
});
