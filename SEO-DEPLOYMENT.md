# Website SEO and SAIL flyer update

Implemented 3 December 2026 in `site-v2` for `https://churchofchrist.mw`. Deployment to the existing Ubuntu/Nginx server and search-engine account submissions remain separate operational steps.

## Included changes

- `/sail-2027/registration-flyer.pdf` is a one-page A4 PDF containing the supplied artwork without cropping, stretching or pixel changes. Its SHA-256 is `4dda90361130096043a8b76ab1743d1349f9c6cac0d812ee4786a81b99c097d1`. The source PNG is also retained publicly. The existing download URLs work without changing bookmarks.
- The SAIL page and metadata now show COMESA Hall, Blantyre, Malawi; 26–28 March 2027; Speak to the Mountain / Mark 11:22–25; and the 31 December 2026 registration deadline. Payment details match the flyer. Source and rendered PDF QR codes decode to the same configured registration form.
- Public pages and ready detail pages share complete canonical social metadata: descriptions, Open Graph URLs/images and Twitter previews. `/social/church` and `/social/sail-2027` serve 1200 × 630 PNG cards using the existing logos.
- Server-rendered JSON-LD describes the church organisation, worship location, website, breadcrumbs, SAIL event, published articles, events and publications. Editorial text is escaped before insertion in script tags. Dates are emitted only when supplied by the records; there are no fabricated founding dates, event times, modification dates or video upload dates.
- The sitemap contains the 14 public landing pages plus every public content, event, program, ministry, homecell, stream and publication detail page. It follows all pages at a 50-record limit and both past/upcoming periods where required. Slugs are canonical; publications use their IDs. Search/filter URLs, legacy identifier aliases, members and private pages are excluded.
- Sitemap discovery is cached for one hour as a complete result. Failed refreshes retain a previous successful result through Next's Data Cache. With no successful result available, a discovery failure produces an error for crawlers to retry instead of publishing an incomplete successful sitemap. API discovery happens at runtime, so an API outage cannot break the website build. Public projections have no `updatedAt`, so `lastModified` is omitted. A 50,000-URL guard requires sitemap splitting before exceeding the protocol limit.
- The application permanently redirects the alternate `www` hostname to the preferred hostname, retaining paths and query strings (HTTP 308). An optional Nginx HTTP 301 redirect is supplied in `deploy/nginx-canonical-host.conf`.
- Removed the redundant 976,639-byte inline-raster SVG favicon. The existing 7,896-byte PNG favicon, ICO and Apple icon remain. Public photos already use responsive Next Image assets, and broadcast players load after the visitor chooses to play; no new eager video loading was introduced.

## Configuration

Merge the needed values from `.env.example` into the existing deployment `.env`. Preserve all existing application settings.

```dotenv
NEXT_PUBLIC_SITE_URL=https://churchofchrist.mw
SEO_SITEMAP_TIMEOUT_MS=8000
SEO_SITEMAP_MAX_PAGES=1000
```

`NEXT_PUBLIC_API_URL` remains the existing API base used by the public website. Optional `SEO_API_URL` can point at a server-reachable internal API base; `/public` is appended by discovery. Leave it blank to reuse `NEXT_PUBLIC_API_URL`. Do not point either value at an authenticated/private API endpoint.

`SEO_GOOGLE_VERIFICATION` and `SEO_BING_VERIFICATION` accept the actual verification-token content from the corresponding property; leave them blank until supplied. Empty values emit no verification tag. These are not account passwords or API credentials. Rebuild/restart after changing metadata or public environment values.

`NEXT_BUILD_DIR` defaults to `.next` for normal builds. An isolated `.next-seo` build directory was used during validation so existing development output was preserved; it is ignored by Git.

## Deployment

From the deployed `site-v2` directory, pull the committed changes, install with `npm ci`, run `npm run build` and restart the existing website process with its updated environment. This change requires no database migration or APK update.

Next's redirect works after the application deploys. For an Nginx-level redirect, merge `deploy/nginx-canonical-host.conf` into the existing configuration: keep the main non-www block proxying to the existing Next process, put `www.churchofchrist.mw` in the separate redirect block, and reuse the site's existing certificate paths. Check the certificate includes the www name. Validate with `sudo nginx -t` before reloading Nginx. If Nginx already defines the HTTP redirect for both names, merge the example rather than creating another conflicting server block.

Run from `site-v2` after deployment:

```bash
npm run seo:audit -- https://churchofchrist.mw
curl -I 'https://www.churchofchrist.mw/sail-2027?source=qr'
curl -I https://churchofchrist.mw/sail-2027/registration-flyer.pdf
```

The www request should return 301 (Nginx) or 308 (Next), with its path/query preserved. The PDF should return 200 and `application/pdf`. The audit checks rendered metadata, single H1 headings, canonical URLs, structured-data syntax/facts, sharing-image dimensions, the exact flyer checksum, robots/sitemap and account noindex behavior.

## Search-engine submission and measurement

1. Verify ownership of the preferred property in Google Search Console and Bing Webmaster Tools using the owner's accounts. Add their real HTML verification tokens to `.env` if using that method, or complete their DNS verification flow.
2. Submit `https://churchofchrist.mw/sitemap.xml` to each property. Use Google's URL Inspection on `/sail-2027`, confirm the live page and selected canonical, then request indexing.
3. Validate the deployed SAIL URL in Google's Rich Results Test and inspect JSON-LD in Schema Markup Validator. Event enhancements depend on search-engine eligibility; optional facts should be added only when actually confirmed. Broadcast records currently lack a true upload date, so no incomplete VideoObject rich-result claim is emitted.
4. Review indexing coverage, Core Web Vitals, clicks, impressions and relevant church/SAIL queries over time. Keep event/registration information current as the deadline passes.

## Validation and limits

The public website test suite and SEO tests cover preserved page content, flyer facts, metadata, JSON-LD escaping, all sitemap pages/periods, canonical identifiers, private/draft exclusions and failure handling. Production build and HTTP checks exercise actual Next output. Sitemap HTTP tests used a separate local fixture API with 51 published records plus events to prove pagination; those are test records only, never production entries. Repeated sitemap requests reuse the cached complete output without new fixture API requests.

Desktop and 390-pixel-wide layouts were reviewed in Edge, and the PDF/OG cards were visually inspected. Google’s unauthenticated PageSpeed API returned HTTP 429 for both requested baselines, so no Lighthouse score or before/after Core Web Vitals improvement is claimed. Run PageSpeed Insights for the deployed URLs after release; the deterministic favicon byte reduction and HTML checks can be verified independently.

No server deployment, DNS edits, search-engine ownership verification or account submission was performed from this workspace.
