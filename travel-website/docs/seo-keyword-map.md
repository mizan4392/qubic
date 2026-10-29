# SEO keyword and page map

This is an intent map, not a ranking forecast. No location, audience market,
licensed service, or language target has been supplied. Geographic and language
targets remain **[business area to be supplied]** and **[target language to be
confirmed]** until the site owner verifies them. The site currently contains
English copy; confirm that English is the intended published language before
configuring language-specific targeting.

| Canonical page         | Search intent                             | Initial topic / keyword theme                               | Editorial notes                                                                                                  |
| ---------------------- | ----------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/`                    | Find the organization or its offering     | Travel services; travel assistance                          | Use the configured site name and accurately describe the actual offering.                                        |
| `/services`            | Compare available help                    | Travel services; visa assistance; flight assistance         | Keep terms aligned with services that are actually offered and published.                                        |
| `/services/{slug}`     | Research a specific service               | `[service name]` + `[verified service area, if applicable]` | Use each service's real title and description. Do not promise outcomes or processing times unless substantiated. |
| `/destinations`        | Explore destination information           | Travel destinations; destination information                | Do not imply coverage of locations that are not in the published destination records.                            |
| `/destinations/{slug}` | Research a destination                    | `[destination]` travel information                          | Use the destination and country values recorded in the content API; do not infer a business location.            |
| `/guides`              | Find practical guidance                   | Travel guides; visa information                             | Keep the collection description factual and avoid implying legal or government authority.                        |
| `/guides/{slug}`       | Answer a specific travel or visa question | `[guide topic]`; `[destination]` visa information           | Have destination-specific advice reviewed by a qualified source and show review/update dates when available.     |
| `/about`               | Verify who operates the site              | `[configured organization name]`                            | Publish verified identity details only; no invented credentials or history.                                      |
| `/contact`             | Contact the organization                  | Contact; inquiry                                            | Add local terms only after the actual service area is confirmed.                                                 |
| `/faq`                 | Resolve a service question                | `[question topic]`                                          | Answers must be visible, current, and consistent with the offered service.                                       |
| `/privacy`, `/cookies` | Understand privacy practices              | Privacy notice; cookie policy                               | Keep the content legally reviewed and aligned with actual data processing.                                       |

## Mapping rules

- Each indexable page should answer one clear visitor intent and use its own
  factual SEO title, meta description, and canonical URL.
- Use natural language. The keyword map is editorial guidance; it is not a
  request to repeat terms mechanically or to add a `keywords` meta tag.
- Keep alternative slug redirects in `SEO_SLUG_REDIRECTS` as local-path pairs.
  Redirect old paths directly to their current canonical path.
- Use the admin's `noindex` setting for drafts, thin pages, or content that
  should not appear in search. The public sitemap excludes noindex and
  unpublished records.
- Never add fabricated reviews, ratings, guarantees, licenses, affiliations,
  business addresses, or service-area claims to metadata or structured data.
