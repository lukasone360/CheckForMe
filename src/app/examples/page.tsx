import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageCredits } from "@/components/page-credits";
import { SiteShell } from "@/components/site-shell";
import { exampleSections } from "@/content/examples";
import { pageDate } from "@/content/page-dates";
import { PUBLISHER_NAME, formatContentDate, site } from "@/lib/site";
import { articleLd, breadcrumbLd, jsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

const path = "/examples";
const title = "Hidden AI trap examples: see each type before and after the scan";
const description =
  "Sample PDF and Word files made by CheckForMe, with a picture of the page and a picture of the scan. Fictional text only. Nothing here explains how to hide text.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
};

export default function ExamplesPage() {
  const dates = pageDate(path);
  const crumbs = [
    { name: "Home", item: site.url },
    { name: "Guides", item: `${site.url}/guides` },
    { name: "Examples", item: `${site.url}${path}` },
  ];
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(articleLd({ headline: title, description, path, published: dates.published, updated: dates.updated })),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd(crumbs)) }} />
      <article className="mx-auto max-w-5xl px-4 pt-12">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/guides", label: "Guides" }, { label: "Examples" }]} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h1>
        <PageCredits path={path} />
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          Every file on this page was made by CheckForMe so you can see a hidden-text pattern before you try the scanner on your own document. None of them is a real assignment, résumé, or student paper. The words are fictional, including the familiar practice sentence about a banana. The first picture is what a person sees. The second picture is what the scan quotes from the same file. Download a file if you want to drop it on the checker yourself. These pages show what a trap looks like. They do not explain how to create one.
        </p>
        <div className="mt-12 space-y-16">
          {exampleSections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">{section.title}</h2>
              <p className="mt-2 text-sm font-semibold text-green-dark">{section.roleLabel}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <figure>
                  <Image
                    src={section.before.src}
                    alt={section.before.alt}
                    width={section.before.width}
                    height={section.before.height}
                    className="h-auto w-full rounded-xl border border-line bg-white"
                  />
                  <figcaption className="mt-2 text-sm text-muted">{section.beforeCaption ?? "Before: the page as a reader sees it."}</figcaption>
                </figure>
                <figure>
                  <Image
                    src={section.after.src}
                    alt={section.after.alt}
                    width={section.after.width}
                    height={section.after.height}
                    className="h-auto w-full rounded-xl border border-line bg-white"
                  />
                  <figcaption className="mt-2 text-sm text-muted">After: what the scan quotes from the same file.</figcaption>
                </figure>
              </div>
              <div className="mt-4 max-w-3xl space-y-3 text-[15px] leading-7 text-[#243246]">
                <p>{section.what} {section.misses}</p>
                <p>{section.reports}</p>
                <p>{section.falseAlarm}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {section.samples.map((sample) => (
                  <a
                    key={sample.href}
                    href={sample.href}
                    className="inline-flex rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:border-navy"
                  >
                    {sample.label}
                  </a>
                ))}
                <Link
                  href={section.scanHref}
                  className="inline-flex rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-deep"
                >
                  Scan this sample
                </Link>
                <Link href={section.guideHref} className="inline-flex items-center text-sm font-semibold text-navy hover:underline">
                  {section.guideLabel}
                </Link>
              </div>
            </section>
          ))}
        </div>
        <p className="mt-16 text-sm text-muted">
          <time dateTime={dates.updated}>Last updated {formatContentDate(dates.updated)}</time>
          {" · "}Made by {PUBLISHER_NAME}
        </p>
      </article>
    </SiteShell>
  );
}
