import type { Metadata } from "next";
import Link from "next/link";
import { SeoDefaults } from "@/components/admin/SeoDefaults";

export const metadata: Metadata = {
  title: "SEO review | Admin",
  description: "Review search metadata defaults and launch readiness.",
};

const checklist = [
  "Confirm the public website URL and preferred canonical domain.",
  "Review default title, description, and social image in site settings.",
  "Check every important published page for accurate title and description.",
  "Review image alt text and travel guidance before publication.",
  "Verify sitemap.xml and robots.txt on the deployed public website.",
  "Set up Google Search Console and inspect indexing after launch.",
];

export default function SeoPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-brand-700">SEO</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-surface-950">
          Search readiness
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-surface-600">
          Review the content and technical basics that help search engines
          understand the public site. This checklist is guidance, not a ranking
          score or prediction.
        </p>
      </header>

      <section
        aria-labelledby="defaults-heading"
        className="rounded-2xl border border-surface-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2
              id="defaults-heading"
              className="font-semibold text-surface-900"
            >
              Metadata defaults
            </h2>
            <p className="mt-1 text-sm text-surface-600">
              Per-page SEO fields override the site-level defaults.
            </p>
          </div>
          <Link
            href="/admin/settings"
            className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            Edit site settings
          </Link>
        </div>
        <SeoDefaults />
      </section>

      <section
        aria-labelledby="checklist-heading"
        className="rounded-2xl border border-surface-200 bg-white p-5 sm:p-6"
      >
        <h2 id="checklist-heading" className="font-semibold text-surface-900">
          Launch checklist
        </h2>
        <ul className="mt-4 space-y-3">
          {checklist.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-6 text-surface-700"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500"
              />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admin/services"
            className="rounded-lg border border-surface-200 px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-50"
          >
            Review services
          </Link>
          <Link
            href="/admin/destinations"
            className="rounded-lg border border-surface-200 px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-50"
          >
            Review destinations
          </Link>
          <Link
            href="/admin/guides"
            className="rounded-lg border border-surface-200 px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-50"
          >
            Review guides
          </Link>
          <Link
            href="/admin/pages"
            className="rounded-lg border border-surface-200 px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-50"
          >
            Review pages
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="docs-heading"
        className="rounded-2xl border border-surface-200 bg-white p-5 sm:p-6"
      >
        <h2 id="docs-heading" className="font-semibold text-surface-900">
          Documentation
        </h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <a
              className="font-medium text-brand-700 underline-offset-4 hover:underline"
              href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
              target="_blank"
              rel="noreferrer"
            >
              Google SEO Starter Guide (opens in a new tab)
            </a>
          </li>
          <li>
            <a
              className="font-medium text-brand-700 underline-offset-4 hover:underline"
              href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview"
              target="_blank"
              rel="noreferrer"
            >
              Google sitemap guidance (opens in a new tab)
            </a>
          </li>
          <li>
            <a
              className="font-medium text-brand-700 underline-offset-4 hover:underline"
              href="https://nextjs.org/docs/app/api-reference/functions/generate-metadata"
              target="_blank"
              rel="noreferrer"
            >
              Next.js metadata API (opens in a new tab)
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
