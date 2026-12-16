import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageCredits } from "@/components/page-credits";
import { RichText } from "@/components/rich-text";
import { SiteShell } from "@/components/site-shell";
import { changelogEntries } from "@/content/changelog";
import { pageDate } from "@/content/page-dates";
import { formatContentDate, site } from "@/lib/site";
import { articleLd, breadcrumbLd, jsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

const path = "/changelog";
const title = "What’s new on CheckForMe";
const description = "A public record of what changed on CheckForMe, with the date of each change.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
};

export default function ChangelogPage() {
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
              { name: title, item: `${site.url}${path}` },
            ]),
          ),
        }}
      />
      <article className="mx-auto max-w-3xl px-4 pt-12">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "What’s new" }]} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h1>
        <PageCredits path={path} />
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Dates below are the days the change landed in the public site, taken from the project history.
        </p>
        <ol className="mt-10 space-y-8">
          {changelogEntries.map((entry) => (
            <li key={`${entry.date}-${entry.title}`}>
              <p className="text-sm text-muted">
                <time dateTime={entry.date}>{formatContentDate(entry.date)}</time>
              </p>
              <h2 className="mt-1 text-xl font-bold text-navy">{entry.title}</h2>
              <p className="mt-2 text-[15px] leading-7 text-[#243246]">
                <RichText text={entry.body} />
              </p>
            </li>
          ))}
        </ol>
      </article>
    </SiteShell>
  );
}
