"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Publication } from "@/types";
import { PublicationCard } from "./PublicationCard";

export function PublicationsClient({
  publications,
}: {
  publications: Publication[];
}) {
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [venueFilter, setVenueFilter] = useState<string>("all");

  const years = useMemo(
    () => Array.from(new Set(publications.map((p) => String(p.year)))).sort((a, b) => Number(b) - Number(a)),
    [publications]
  );

  const topics = useMemo(
    () => Array.from(new Set(publications.flatMap((p) => p.topics))).sort(),
    [publications]
  );

  const venues = useMemo(
    () => Array.from(new Set(publications.map((p) => p.venue))).sort(),
    [publications]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.venue.toLowerCase().includes(q);
      const matchesYear = yearFilter === "all" || String(pub.year) === yearFilter;
      const matchesStatus = statusFilter === "all" || pub.status === statusFilter;
      const matchesTopic = topicFilter === "all" || pub.topics.includes(topicFilter);
      const matchesVenue = venueFilter === "all" || pub.venue === venueFilter;
      return matchesQuery && matchesYear && matchesStatus && matchesTopic && matchesVenue;
    });
  }, [publications, query, yearFilter, statusFilter, topicFilter, venueFilter]);

  const publishedPapers = filtered.filter((p) => p.category === "published");
  const acceptedPapers = filtered.filter((p) => p.category === "accepted");
  const softwarePapers = filtered.filter((p) => p.category === "software");

  return (
    <div className="space-y-10">
      {/* Search & Filter Bar */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-surface-dark md:grid-cols-5">
        <div className="relative md:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, or venue..."
            aria-label="Search publications"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
        >
          <option value="all">All Statuses</option>
          <option value="Published">Published</option>
          <option value="Accepted">Accepted</option>
          <option value="Software Publication">Software Publication</option>
        </select>

        <select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          aria-label="Filter by year"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
        >
          <option value="all">All Years</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          aria-label="Filter by research topic"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
        >
          <option value="all">All Topics</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>

        <select
          value={venueFilter}
          onChange={(e) => setVenueFilter(e.target.value)}
          aria-label="Filter by journal or conference"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white md:col-span-5"
        >
          <option value="all">All Journals & Conferences</option>
          {venues.map((venue) => (
            <option key={venue} value={venue}>
              {venue}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-surface-dark dark:text-slate-300">
          No publications match the current filter criteria.
        </div>
      )}

      {/* Published Research Papers */}
      {publishedPapers.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Published Research Papers ({publishedPapers.length})
          </h2>
          <div className="mt-5 space-y-5">
            {publishedPapers.map((pub) => (
              <PublicationCard key={pub.slug} publication={pub} />
            ))}
          </div>
        </section>
      )}

      {/* Accepted Research Papers */}
      {acceptedPapers.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Accepted Research Papers ({acceptedPapers.length})
          </h2>
          <div className="mt-5 space-y-5">
            {acceptedPapers.map((pub) => (
              <PublicationCard key={pub.slug} publication={pub} />
            ))}
          </div>
        </section>
      )}

      {/* Software Publications */}
      {softwarePapers.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Software Publications ({softwarePapers.length})
          </h2>
          <div className="mt-5 space-y-5">
            {softwarePapers.map((pub) => (
              <PublicationCard key={pub.slug} publication={pub} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
