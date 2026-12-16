import type { MetadataRoute } from "next";
import { guideCatalog } from "@/content/guide-catalog";
import { pageDate } from "@/content/page-dates";
import { site } from "@/lib/site";

const extraPaths = [
  "/",
  "/resume-checker",
  "/document-checker",
  "/pdf-metadata-checker",
  "/faq",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/examples",
  "/ai-traps-in-the-news",
  "/changelog",
  "/guides",
] as const;

const paths = [...extraPaths, ...guideCatalog.map((guide) => guide.href)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => {
    const dates = pageDate(path);
    const priority =
      path === "/"
        ? 1
        : path === "/resume-checker" || path === "/document-checker" || path === "/pdf-metadata-checker"
          ? 0.8
          : 0.7;
    return {
      url: `${site.url}${path === "/" ? "" : path}`,
      lastModified: new Date(dates.updated),
      changeFrequency: path === "/" || path === "/ai-traps-in-the-news" || path === "/changelog" ? "weekly" : "monthly",
      priority,
    };
  });
}