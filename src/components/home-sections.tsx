import Link from "next/link";
import { exampleSections } from "@/content/examples";
import { latestChangelog } from "@/content/changelog";
import { latestNews } from "@/content/news";
import { formatContentDate } from "@/lib/site";

export function HomeSections() {
  return (
    <>
      <section id="how-it-works" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["1", "Drop the file", "PDF, DOCX, or a pasted paragraph. The file stays in this tab."],
            ["2", "Scan locally", "The browser reads text, color, size, position, and the places Word hides writing."],
            ["3", "Read the verdict", "Each warning quotes the hidden text and says where it was. Notes are listed so you can read them."],
          ].map(([step, title, body]) => (
            <li key={step} className="rounded-2xl border border-line px-5 py-5">
              <span className="text-sm font-bold text-green-dark">Step {step}</span>
              <h3 className="mt-1 font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
        <figure className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/examples/home-scan.webp"
            alt="A scan of the sample homework file, quoting white text, tiny text, and an invisible character."
            width={768}
            height={1250}
            className="h-auto w-full rounded-2xl border border-line bg-white"
          />
          <figcaption className="mt-2 text-sm text-muted">
            A scan of the sample homework file on this page. The quote is text that was painted white, set smaller than 2 points, or stored as an invisible character.
          </figcaption>
        </figure>
      </section>

      <section id="features" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">What each finding means</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Warning rows change the result. Shown rows are notes you can read. They do not change the result. The labels are the ones the scan uses.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {exampleSections.map((item) => (
            <li key={item.id} className="rounded-xl border border-line bg-white px-4 py-4">
              <h3 className="text-sm font-semibold text-ink">{item.finding}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.what}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-green-dark">{item.roleLabel}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.falseAlarm}</p>
              <p className="mt-3 text-sm">
                <Link href={`/examples#${item.id}`} className="font-semibold text-navy hover:underline">See an example</Link>
                {" · "}
                <Link href={item.guideHref} className="font-semibold text-navy hover:underline">{item.guideLabel}</Link>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="samples" className="mx-auto max-w-5xl px-4 pb-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Try it on a sample</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          The button above loads one homework file. The <Link href="/examples" className="font-semibold text-navy hover:underline">examples gallery</Link> has a separate file for each pattern, and each one can be downloaded.
        </p>
      </section>

      <section id="security" className="bg-mist">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Your file stays on your device</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
            <li>The scan runs in the browser.</li>
            <li>The file is never uploaded.</li>
            <li>Closing the tab drops it from memory.</li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The hosting provider can still see ordinary web traffic, such as the page you requested and your IP address. That log does not include the assignment. Page views are counted with Vercel Web Analytics, which does not use cookies and does not receive the file. Ads may be served by third parties, including Google. Details and how to opt out are in the{" "}
            <Link href="/privacy" className="font-semibold text-navy hover:underline">privacy policy</Link>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Who it’s for</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Students", "Check an assignment before you paste it anywhere.", "/"],
            ["Applicants", "Check a résumé before you send it.", "/resume-checker"],
            ["Anyone with a file", "Check a PDF or Word document that is neither of those.", "/document-checker"],
          ].map(([title, body, href]) => (
            <li key={href}>
              <Link href={href} className="block h-full rounded-2xl border border-line px-5 py-5 hover:border-navy">
                <h3 className="font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Latest</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">News</h3>
            <ul className="mt-3 space-y-3">
              {latestNews.map((entry) => (
                <li key={entry.url}>
                  <Link href="/ai-traps-in-the-news" className="text-sm font-semibold text-navy hover:underline">
                    {entry.headline}
                  </Link>
                  <p className="text-xs text-muted">
                    <time dateTime={entry.date}>{formatContentDate(entry.date)}</time>
                    {" · "}
                    {entry.outlet}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">What’s new</h3>
            <ul className="mt-3 space-y-3">
              {latestChangelog.map((entry) => (
                <li key={entry.title}>
                  <Link href="/changelog" className="text-sm font-semibold text-navy hover:underline">
                    {entry.title}
                  </Link>
                  <p className="text-xs text-muted">
                    <time dateTime={entry.date}>{formatContentDate(entry.date)}</time>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm">
          <Link href="/guides" className="font-semibold text-navy hover:underline">All guides</Link>
        </p>
      </section>

      <section id="about" className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Made by Pixie Ventures</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          CheckForMe is a single-purpose checker: one job, no account, and a clear answer. Pixie Ventures publishes the site. It reports what is inside a file so concealed text is visible before you paste the document somewhere else. It does not write the assignment, and a clean result is not a guarantee that nothing was missed.
        </p>
        <p className="mt-3 text-sm">
          <Link href="/about" className="font-semibold text-navy hover:underline">About</Link>
          {" · "}
          <Link href="/contact" className="font-semibold text-navy hover:underline">Contact</Link>
        </p>
      </section>
    </>
  );
}
