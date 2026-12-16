import Link from "next/link";
import { pageDate } from "@/content/page-dates";
import { AUTHOR_LINK, AUTHOR_ROLE, authorName, formatContentDate } from "@/lib/site";

export function PageCredits({ path }: { path: string }) {
  const dates = pageDate(path);
  const name = authorName();
  const showPublished = dates.published !== dates.updated;
  return (
    <p className="mt-3 text-sm leading-relaxed text-muted">
      {name ? (
        <>
          By{" "}
          <Link href={AUTHOR_LINK.trim() || "/about"} className="font-semibold text-navy hover:underline">
            {name}
          </Link>
          {AUTHOR_ROLE.trim() ? <span>, {AUTHOR_ROLE.trim()}</span> : null}
          <span> · </span>
        </>
      ) : null}
      {showPublished ? (
        <>
          <time dateTime={dates.published}>Published {formatContentDate(dates.published)}</time>
          <span> · </span>
        </>
      ) : null}
      <time dateTime={dates.updated}>Last updated {formatContentDate(dates.updated)}</time>
    </p>
  );
}
