import type { Metadata } from "next";
import { articlesByDate, type Article } from "@/data/articles";

export const metadata: Metadata = {
  title: "Writing & Talks • Randy Oest",
  description: "Articles and talks by Randy Oest on design systems, content strategy, UX, and leadership.",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function groupByYear(list: Article[]) {
  const groups: { label: string; items: Article[] }[] = [];
  for (const article of list) {
    const label = article.date ? article.date.slice(0, 4) : "Undated";
    const last = groups[groups.length - 1];
    if (last && last.label === label) {
      last.items.push(article);
    } else {
      groups.push({ label, items: [article] });
    }
  }
  return groups;
}

export default function WritingPage() {
  const groups = groupByYear(articlesByDate);

  return (
    <div className="max-w-4xl mx-auto px-8 md:px-8 lg:px-16 pb-44">
      <header className="mb-16">
        <h1 className="text-4xl md:text-6xl font-semibold mb-4 text-balance">Writing &amp; Talks</h1>
        <p className="text-xl text-balance">
          Articles and talks on design systems, content strategy, UX, and leadership.
        </p>
      </header>

      <div className="flex flex-col gap-16">
        {groups.map((group) => (
          <section key={group.label} aria-labelledby={`year-${group.label}`}>
            <h2
              id={`year-${group.label}`}
              className="text-2xl font-semibold mb-6 pb-2 border-b border-slate-200"
            >
              {group.label}
            </h2>
            <ul className="flex flex-col gap-6">
              {group.items.map((article) => (
                <li
                  key={article.title}
                  className="grid gap-1 md:grid-cols-[5rem_1fr] md:gap-6"
                >
                  <span className="text-sm text-slate-700 md:pt-1 tabular-nums">
                    {article.date && (
                      <time dateTime={article.date}>
                        {dateFormatter.format(new Date(article.date))}
                      </time>
                    )}
                  </span>
                  <div>
                    {article.url ? (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-medium text-slate-800 hover:text-blue-600 transition-colors text-pretty"
                      >
                        {article.title}
                      </a>
                    ) : (
                      <span className="text-lg font-medium text-slate-800 text-pretty">
                        {article.title}
                      </span>
                    )}
                    <p className="text-sm text-slate-700 mt-1">
                      {article.kind === "video" ? `Video · ${article.publication}` : article.publication}
                      {article.coAuthors && article.coAuthors.length > 0 && (
                        <> · with {article.coAuthors.join(", ")}</>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
