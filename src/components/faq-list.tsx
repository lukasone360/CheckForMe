import Link from "next/link";
import type { FaqItem } from "@/lib/faq";
import { RichText } from "./rich-text";

export function FaqList({
  items,
  title = "Questions",
  moreHref,
}: {
  items: FaqItem[];
  title?: string;
  moreHref?: string;
}) {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{title}</h2>
      <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
        {items.map((item) => (
          <details key={item.question} className="group px-5 py-4">
            <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                {item.question}
                <span className="mt-0.5 text-muted group-open:rotate-45" aria-hidden="true">+</span>
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              <RichText text={item.answer} />
            </p>
          </details>
        ))}
      </div>
      {moreHref ? (
        <p className="mt-4 text-sm">
          <Link href={moreHref} className="font-semibold text-navy hover:underline">See all FAQs</Link>
        </p>
      ) : null}
    </section>
  );
}
