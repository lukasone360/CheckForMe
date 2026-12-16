import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { PageCredits } from "@/components/page-credits";
import { SiteShell } from "@/components/site-shell";
import { pageDate } from "@/content/page-dates";
import { faqGroups, faqItems } from "@/lib/faq";
import { site } from "@/lib/site";
import { articleLd, breadcrumbLd, faqPageLd, jsonLd } from "@/lib/structured-data";

const path = "/faq";
const title = "CheckForMe FAQ: hidden text, AI prompts, and how scans work";
const description = "Answers about local scanning, file types, hidden text, results, privacy, and the three check modes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
};

export default function FaqPage() {
  const dates = pageDate(path);
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqPageLd(faqItems)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbLd([
              { name: "Home", item: site.url },
              { name: "FAQ", item: `${site.url}${path}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            articleLd({
              headline: "CheckForMe FAQ",
              description,
              path,
              published: dates.published,
              updated: dates.updated,
            }),
          ),
        }}
      />
      <article className="mx-auto max-w-3xl px-4 pt-12">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "FAQ" }]} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">CheckForMe FAQ</h1>
        <PageCredits path={path} />
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Longer answers than the short list on the home page. The home page keeps a few of the same topics in different words, and links here.
        </p>
      </article>
      {faqGroups.map((group) => (
        <FaqList key={group.heading} items={group.items} title={group.heading} />
      ))}
    </SiteShell>
  );
}
