interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ headings }: { headings: HeadingItem[] }) {
  if (headings.length === 0) return null;

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-surface-dark">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal">
        Table of Contents
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={heading.level === 3 ? "pl-3 text-xs" : undefined}
          >
            <a
              href={`#${heading.id}`}
              className="text-slate-600 transition-colors hover:text-teal dark:text-slate-300 dark:hover:text-teal"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
