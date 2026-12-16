import type { FaqItem } from "./faq";
import { AUTHOR_LINK, AUTHOR_ROLE, PUBLISHER_NAME, PUBLISHER_PATH, authorName, site } from "./site";

export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function faqPageLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleLd(page: {
  headline: string;
  description: string;
  path: string;
  published: string;
  updated: string;
}) {
  const name = authorName();
  const url = `${site.url}${page.path === "/" ? "" : page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.headline,
    description: page.description,
    datePublished: page.published,
    dateModified: page.updated,
    mainEntityOfPage: url,
    publisher: {
      "@type": "Organization",
      name: PUBLISHER_NAME,
      url: `${site.url}${PUBLISHER_PATH}`,
    },
    ...(name
      ? {
          author: {
            "@type": "Person",
            name,
            ...(AUTHOR_ROLE.trim() ? { jobTitle: AUTHOR_ROLE.trim() } : {}),
            url: AUTHOR_LINK.trim() || `${site.url}${PUBLISHER_PATH}`,
          },
        }
      : {}),
  };
}

export function breadcrumbLd(items: readonly { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}
