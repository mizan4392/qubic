# SEO launch checklist

## Configuration and identity

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (HTTPS, no
      path, query, or fragment) before deploying.
- [ ] Confirm the actual organization name and configure it in public site
      settings. Organization and WebSite JSON-LD are emitted only when that name
      is configured.
- [ ] Supply and verify the actual business/service area: **[business area to
      be supplied]**. Do not add a `LocalBusiness` entity unless there is a real,
      eligible physical location with verified details.
- [ ] Confirm the language of the published content. Current page copy is
      English; the intended language/market is **[target language to be
      confirmed]**. Do not declare an unsupported regional locale.
- [ ] Review contact details, service claims, destinations, and all visa/travel
      guidance for accuracy. Remove example or placeholder data before launch.
- [ ] Check that every indexable page has a distinct, factual title and
      description, a canonical URL, and an appropriate social image when one is
      available.

## Crawl and index controls

- [ ] Review `https://<production-domain>/robots.txt`; it should allow public
      pages and reference the production sitemap.
- [ ] Review `https://<production-domain>/sitemap.xml`; confirm every URL is
      canonical, returns a successful page response, and is published/indexable.
- [ ] Confirm draft and noindex content is absent from the sitemap and receives
      `noindex,follow` metadata where it is publicly reachable.
- [ ] Test an unknown service, destination, guide, and content-page slug; each
      should return a real 404 response.
- [ ] Configure `SEO_SLUG_REDIRECTS` for changed content paths and verify each
      resolves directly to the new canonical URL with a permanent redirect.
- [ ] Inspect representative HTML with JavaScript disabled or `curl`; the page
      title, main content, breadcrumb, and structured data should be present in
      server-rendered HTML.
- [ ] Validate JSON-LD using Google's Rich Results Test and Schema.org's
      validator. The site intentionally emits no review/rating claims and no
      `LocalBusiness` data. Structured data does not guarantee a rich result.
- [ ] Verify image URLs and meaningful visible image alt text; use social-image
      fields only for assets that exist and can be fetched publicly.

## Google Search Console manual setup

Search Console cannot be connected from this development environment. Complete
these steps manually after the production domain is available:

1. Sign in to [Google Search Console](https://search.google.com/search-console/)
   with an authorized organization account.
2. Add a **Domain property** for the verified production domain. Publish the
   TXT record Google supplies in the domain's DNS, then click **Verify**.
   Alternatively, use the URL-prefix property and its supported verification
   method if DNS access is unavailable.
3. Open **Sitemaps**, submit `https://<production-domain>/sitemap.xml`, and
   check the processing result.
4. Use **URL Inspection** on the home page and representative service,
   destination, guide, and content pages. Request indexing only for pages that
   are published, canonical, useful, and indexable.
5. Review **Page indexing**, **Sitemaps**, and **Core Web Vitals** reports
   regularly. Investigate 404s, redirect chains, duplicate canonicals, blocked
   resources, and unexpected noindex pages.
6. Re-submit the sitemap after significant publishing changes if Search
   Console does not pick up its refreshed contents.

## Publishing and refresh behavior

- Public content, metadata, and the sitemap are read server-side from the
  versioned public API. API fetches and route output use the configured
  `NEXT_REVALIDATE_SECONDS` interval (60 seconds by default); content edits are
  reflected without rebuilding or redeploying the website.
- Publish content through the admin and verify its public API record,
  canonical route, metadata, and sitemap entry. A noindex record should not
  appear in the sitemap.
