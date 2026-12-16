import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageCredits } from "@/components/page-credits";
import { SiteShell } from "@/components/site-shell";
import { newsEntries } from "@/content/news";
import { pageDate } from "@/content/page-dates";
import { formatContentDate, site } from "@/lib/site";
import { articleLd, breadcrumbLd, jsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

const path = "/ai-traps-in-the-news";
const title = "AI traps in the news";
const description =
  "A dated log of public reports about hidden prompts and hidden text in homework, hiring, peer review, and job postings. Each entry links to its source.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
};

export default function NewsPage() {
  const dates = pageDate(path);
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(articleLd({ headline: title, description, path, published: dates.published, updated: dates.updated })),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbLd([
              { name: "Home", item: site.url },
              { name: "Guides", item: `${site.url}/guides` },
              { name: title, item: `${site.url}${path}` },
            ]),
          ),
        }}
      />
      <article className="mx-auto max-w-3xl px-4 pt-12">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/guides", label: "Guides" }, { label: "News" }]} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h1>
        <PageCredits path={path} />
        <p className="mt-4 text-lg leading-relaxed text-muted">
          A running log of public reports about hidden prompts and hidden text in homework, hiring, peer review, and job postings. Each entry links to its source. The summaries are ours. The dates are the publication dates on those pages.
        </p>
        <p className="mt-3 text-sm text-muted">
          <time dateTime={dates.updated}>Last updated {formatContentDate(dates.updated)}</time>
        </p>
        <ol className="mt-10 space-y-8">
          {newsEntries.map((entry) => (
            <li key={entry.url} className="rounded-2xl border border-line px-5 py-5">
              <p className="text-sm text-muted">
                <time dateTime={entry.date}>{formatContentDate(entry.date)}</time>
                {" · "}
                {entry.outlet}
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy">
                <a href={entry.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {entry.headline}
                </a>
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-[#243246]">{entry.summary}</p>
              <p className="mt-3 flex flex-wrap gap-2 text-sm">
                <Link href={entry.exampleHref} className="rounded-full bg-mist px-3 py-1 font-semibold text-navy hover:underline">
                  {entry.trapLabel}
                </Link>
                <Link href={entry.guideHref} className="rounded-full bg-mist px-3 py-1 font-semibold text-navy hover:underline">
                  {entry.guideLabel}
                </Link>
                {entry.affects.map((who) => (
                  <span key={who} className="rounded-full border border-line px-3 py-1 text-muted">
                    {who}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </article>
    </SiteShell>
  );
}
