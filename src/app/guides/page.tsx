import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageCredits } from "@/components/page-credits";
import { SiteShell } from "@/components/site-shell";
import { guideGroups } from "@/content/guide-groups";
import { pageDate } from "@/content/page-dates";
import { formatContentDate, site } from "@/lib/site";
import { articleLd, breadcrumbLd, jsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

const path = "/guides";
const title = "Guides to hidden text and AI traps";
const description =
  "Guides for homework, PDFs, Word files, résumés, and invisible characters, plus examples and a news log.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
};

export default function GuidesPage() {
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
              { name: "Guides", item: `${site.url}${path}` },
            ]),
          ),
        }}
      />
      <article className="mx-auto max-w-5xl px-4 pt-12">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Guides" }]} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h1>
        <PageCredits path={path} />
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          Each guide explains one place hidden text shows up, how to look for it yourself, and where a scan can be wrong. The examples are files we made. The news log links out to the original reports.
        </p>
        <div className="mt-10 space-y-12">
          {guideGroups.map((group) => (
            <section key={group.id} aria-labelledby={group.id}>
              <h2 id={group.id} className="text-xl font-bold text-navy">{group.title}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.entries.map((entry) => (
                  <li key={entry.href}>
                    <Link href={entry.href} className="block h-full rounded-xl border border-line bg-white px-4 py-4 hover:border-navy">
                      <span className="text-sm font-semibold text-navy">{entry.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{entry.description}</span>
                      <time dateTime={entry.updated} className="mt-2 block text-xs text-muted">
                        Last updated {formatContentDate(entry.updated)}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </SiteShell>
  );
}
