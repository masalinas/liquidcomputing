import { useEffect, useState } from 'react';
import {
  filterLabIndexItems,
  getEntryRepositories,
  paginateItems,
  PHASE_META,
  type DocSummary,
  type LabEntry,
  type LabIndexFilter,
  type LabPhase,
} from '../lib/catalog-core';

const PAGE_SIZE = 5;

interface LabIndexProps {
  entries: LabEntry[];
  docs: DocSummary[];
  parentEntryByProjectSlug: Record<string, LabEntry>;
  topics: string[];
  phaseCounts: Record<LabPhase, number>;
  selectedPhase: LabIndexFilter;
  selectedTopic: string;
  onPhaseChange: (phase: LabIndexFilter) => void;
  onTopicChange: (topic: string) => void;
  onReset: () => void;
}

const PHASE_FILTERS: Array<{ value: LabIndexFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'vapor', label: 'Vapor · Ideas' },
  { value: 'liquid', label: 'Liquid · PoCs' },
  { value: 'solid', label: 'Solid · Products' },
  { value: 'docs', label: 'Docs' },
];

export default function LabIndex({
  entries,
  docs,
  parentEntryByProjectSlug,
  topics,
  phaseCounts,
  selectedPhase,
  selectedTopic,
  onPhaseChange,
  onTopicChange,
  onReset,
}: LabIndexProps) {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPhase, selectedTopic]);

  const filtered = filterLabIndexItems(
    entries,
    docs,
    parentEntryByProjectSlug,
    selectedPhase,
    selectedTopic,
  );
  const totalCount = entries.length + docs.length;
  const paginated = paginateItems(filtered, currentPage, PAGE_SIZE);
  const pageNumbers = Array.from({ length: paginated.totalPages }, (_, i) => i + 1);

  const hasActiveFilters = selectedPhase !== 'all' || selectedTopic !== 'all';

  return (
    <section id="lab-index" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--lc-liquid)' }}>
            Lab Index · Project Summary
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--lc-text-strong)' }}>
            Curated Catalog Overview
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--lc-text-muted)' }}>
            Scan every published idea, proof of concept, product, and document by category or technical domain.
          </p>
        </div>

        <div className="font-mono text-xs" style={{ color: 'var(--lc-text-muted)' }} aria-live="polite">
          {filtered.length === 0 ? (
            <>
              Showing <strong style={{ color: 'var(--lc-text-strong)' }}>0</strong> of {totalCount} items
            </>
          ) : paginated.totalPages > 1 ? (
            <>
              Showing{' '}
              <strong style={{ color: 'var(--lc-text-strong)' }}>
                {paginated.startIndex}&ndash;{paginated.endIndex}
              </strong>{' '}
              of <strong style={{ color: 'var(--lc-text-strong)' }}>{filtered.length}</strong> items
              {hasActiveFilters ? ` (${totalCount} total)` : ''}
            </>
          ) : (
            <>
              Showing <strong style={{ color: 'var(--lc-text-strong)' }}>{filtered.length}</strong> of{' '}
              {totalCount} items
            </>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="mb-6 flex flex-col gap-3 rounded-2xl border p-4 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderColor: 'var(--lc-border)', backgroundColor: 'var(--lc-bg-elevated)' }}
      >
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by maturity phase or documentation">
          {PHASE_FILTERS.map((filter) => {
            const active = selectedPhase === filter.value;
            const count =
              filter.value === 'all'
                ? totalCount
                : filter.value === 'docs'
                  ? docs.length
                  : phaseCounts[filter.value];
            const activeStyle =
              filter.value === 'all'
                ? {
                    borderColor: 'var(--lc-liquid)',
                    backgroundColor: 'var(--lc-liquid-soft)',
                    color: 'var(--lc-text-strong)',
                  }
                : filter.value === 'docs'
                  ? {
                      borderColor: 'var(--lc-liquid-2)',
                      backgroundColor: 'var(--lc-liquid-soft)',
                      color: 'var(--lc-text-strong)',
                    }
                  : {
                      borderColor: `var(--lc-${filter.value})`,
                      backgroundColor: `var(--lc-${filter.value}-soft)`,
                      color: 'var(--lc-text-strong)',
                    };
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => onPhaseChange(filter.value)}
                aria-pressed={active}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                style={
                  active
                    ? activeStyle
                    : {
                        borderColor: 'var(--lc-border)',
                        backgroundColor: 'var(--lc-surface)',
                        color: 'var(--lc-text-muted)',
                      }
                }
              >
                <span>{filter.label}</span>
                <span className="font-mono text-[11px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="topic-filter" className="text-xs font-medium" style={{ color: 'var(--lc-text-muted)' }}>
            Topic:
          </label>
          <select
            id="topic-filter"
            value={selectedTopic}
            onChange={(e) => onTopicChange(e.target.value)}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
            style={{
              borderColor: 'var(--lc-border-strong)',
              backgroundColor: 'var(--lc-surface)',
              color: 'var(--lc-text-strong)',
            }}
          >
            <option value="all">All Topics ({topics.length})</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--lc-border)',
                color: 'var(--lc-text-muted)',
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Scannable Summary Table / Rows */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-10 text-center"
          style={{ borderColor: 'var(--lc-border)', backgroundColor: 'var(--lc-bg-elevated)' }}
        >
          <p className="mb-3 text-sm font-medium" style={{ color: 'var(--lc-text-strong)' }}>
            No lab entries match the selected phase and topic combination.
          </p>
          <p className="mb-5 text-xs" style={{ color: 'var(--lc-text-muted)' }}>
            Try widening your filter or resetting to browse the full Liquid Computing catalog.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer"
            style={{
              borderColor: 'var(--lc-liquid-border)',
              backgroundColor: 'var(--lc-liquid-soft)',
              color: 'var(--lc-text-strong)',
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className="overflow-hidden rounded-2xl border"
          style={{ borderColor: 'var(--lc-border)', backgroundColor: 'var(--lc-bg-elevated)' }}
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr
                  className="border-b font-mono text-[11px] uppercase tracking-wider"
                  style={{
                    borderColor: 'var(--lc-border)',
                    backgroundColor: 'var(--lc-surface)',
                    color: 'var(--lc-text-muted)',
                  }}
                >
                  <th className="px-4 py-3">Type / Phase</th>
                  <th className="px-4 py-3">Project / Doc</th>
                  <th className="hidden px-4 py-3 md:table-cell">Topics &amp; Stack</th>
                  <th className="hidden px-4 py-3 lg:table-cell">Summary</th>
                  <th className="px-4 py-3 text-right">Links</th>
                </tr>
              </thead>
              <tbody>
                {paginated.items.map((item) => {
                  if (item.kind === 'doc') {
                    const { doc, topics: docTopics, parentEntry } = item;
                    return (
                      <tr
                        key={`doc-${doc.route}`}
                        className="border-b transition-colors last:border-b-0"
                        style={{ borderColor: 'var(--lc-border)' }}
                      >
                        <td className="whitespace-nowrap px-4 py-4 align-top">
                          <span
                            className="phase-badge"
                            style={{
                              color: 'var(--lc-liquid-2)',
                              backgroundColor: 'var(--lc-liquid-soft)',
                              border: '1px solid var(--lc-liquid-border)',
                            }}
                          >
                            Doc
                          </span>
                        </td>

                        <td className="px-4 py-4 align-top">
                          <a
                            href={doc.route}
                            className="font-semibold hover:underline"
                            style={{ color: 'var(--lc-text-strong)' }}
                          >
                            {doc.title}
                          </a>
                          <p className="mt-1 text-xs leading-relaxed lg:hidden" style={{ color: 'var(--lc-text-muted)' }}>
                            {doc.summary}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <span
                              className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                              style={{
                                backgroundColor: 'var(--lc-surface)',
                                color: 'var(--lc-text-muted)',
                              }}
                            >
                              {doc.docKind === 'topic' ? 'Topic Guide' : 'Project Doc'}
                            </span>
                            {parentEntry && (
                              <a
                                href={parentEntry.route}
                                className="rounded px-1.5 py-0.5 font-mono text-[10px] hover:underline"
                                style={{
                                  backgroundColor: `var(--lc-${parentEntry.phase}-soft)`,
                                  color: `var(--lc-${parentEntry.phase})`,
                                }}
                              >
                                {PHASE_META[parentEntry.phase].label}: {parentEntry.title}
                              </a>
                            )}
                          </div>
                        </td>

                        <td className="hidden px-4 py-4 align-top md:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {docTopics.map((topic) => (
                              <button
                                key={topic}
                                type="button"
                                onClick={() => onTopicChange(topic)}
                                className="rounded border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer"
                                style={{
                                  borderColor: 'var(--lc-border)',
                                  backgroundColor: 'var(--lc-surface)',
                                  color: 'var(--lc-text)',
                                }}
                              >
                                {topic}
                              </button>
                            ))}
                          </div>
                        </td>

                        <td
                          className="hidden max-w-sm px-4 py-4 align-top text-xs leading-relaxed lg:table-cell"
                          style={{ color: 'var(--lc-text-muted)' }}
                        >
                          {doc.summary}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4 text-right align-top">
                          <div className="flex flex-col items-end gap-1.5 text-xs">
                            <a
                              href={doc.route}
                              className="font-semibold hover:underline"
                              style={{ color: 'var(--lc-liquid-2)' }}
                            >
                              Read &rarr;
                            </a>
                            {doc.repoUrl && (
                              <a
                                href={doc.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[11px] hover:underline"
                                style={{ color: 'var(--lc-text-muted)' }}
                              >
                                GitHub &#8599;
                              </a>
                            )}
                            {!doc.repoUrl && parentEntry && (
                              <a
                                href={parentEntry.route}
                                className="font-mono text-[11px] hover:underline"
                                style={{ color: 'var(--lc-text-muted)' }}
                              >
                                Overview &rarr;
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  }

                  const { entry } = item;
                  const meta = PHASE_META[entry.phase];
                  const repositories = getEntryRepositories(entry);
                  return (
                    <tr
                      key={`${entry.phase}-${entry.slug}`}
                      className="border-b transition-colors last:border-b-0"
                      style={{ borderColor: 'var(--lc-border)' }}
                    >
                      <td className="whitespace-nowrap px-4 py-4 align-top">
                        <span className={`phase-badge phase-badge-${entry.phase}`}>
                          {meta.label}
                        </span>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <a
                          href={entry.route}
                          className="font-semibold hover:underline"
                          style={{ color: 'var(--lc-text-strong)' }}
                        >
                          {entry.title}
                        </a>
                        <p className="mt-1 text-xs leading-relaxed lg:hidden" style={{ color: 'var(--lc-text-muted)' }}>
                          {entry.summary}
                        </p>
                        {entry.linkedDocs.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {entry.linkedDocs.map((doc) => (
                              <a
                                key={doc.route}
                                href={doc.route}
                                className="rounded px-1.5 py-0.5 font-mono text-[10px] hover:underline"
                                style={{
                                  backgroundColor: 'var(--lc-liquid-soft)',
                                  color: 'var(--lc-liquid)',
                                }}
                              >
                                Doc: {doc.title}
                              </a>
                            ))}
                          </div>
                        )}
                      </td>

                      <td className="hidden px-4 py-4 align-top md:table-cell">
                        <div className="flex flex-wrap gap-1">
                          {entry.topics.map((topic) => (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => onTopicChange(topic)}
                              className="rounded border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer"
                              style={{
                                borderColor: 'var(--lc-border)',
                                backgroundColor: 'var(--lc-surface)',
                                color: 'var(--lc-text)',
                              }}
                            >
                              {topic}
                            </button>
                          ))}
                        </div>
                        <div
                          className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[11px]"
                          style={{ color: 'var(--lc-text-muted)' }}
                        >
                          {entry.stack.slice(0, 4).map((tech) => (
                            <span key={tech}>#{tech}</span>
                          ))}
                        </div>
                      </td>

                      <td
                        className="hidden max-w-sm px-4 py-4 align-top text-xs leading-relaxed lg:table-cell"
                        style={{ color: 'var(--lc-text-muted)' }}
                      >
                        {entry.summary}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-right align-top">
                        <div className="flex flex-col items-end gap-1.5 text-xs">
                          <a
                            href={entry.route}
                            className="font-semibold hover:underline"
                            style={{ color: `var(--lc-${entry.phase})` }}
                          >
                            Read &rarr;
                          </a>
                          {repositories.length === 1 && (
                            <a
                              href={repositories[0].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[11px] hover:underline"
                              style={{ color: 'var(--lc-text-muted)' }}
                            >
                              GitHub &#8599;
                            </a>
                          )}
                          {repositories.length > 1 && (
                            <a
                              href={entry.route}
                              className="font-mono text-[11px] hover:underline"
                              style={{ color: 'var(--lc-text-muted)' }}
                              title={repositories.map((repo) => repo.label).join(' · ')}
                            >
                              {repositories.length} Repos &rarr;
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {paginated.totalPages > 1 && (
            <div
              className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              style={{
                borderColor: 'var(--lc-border)',
                backgroundColor: 'var(--lc-surface)',
              }}
            >
              <span className="font-mono text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                Page <strong style={{ color: 'var(--lc-text-strong)' }}>{paginated.page}</strong> of{' '}
                <strong style={{ color: 'var(--lc-text-strong)' }}>{paginated.totalPages}</strong>
              </span>

              <nav
                aria-label="Catalog pagination"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={paginated.page <= 1}
                  className="rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
                  style={{
                    borderColor: 'var(--lc-border-strong)',
                    backgroundColor: 'var(--lc-bg-elevated)',
                    color: 'var(--lc-text-strong)',
                  }}
                >
                  &larr; Prev
                </button>

                {pageNumbers.map((pageNum) => {
                  const isCurrent = pageNum === paginated.page;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className="min-w-[2rem] rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer"
                      style={
                        isCurrent
                          ? {
                              borderColor: 'var(--lc-liquid)',
                              backgroundColor: 'var(--lc-liquid-soft)',
                              color: 'var(--lc-text-strong)',
                            }
                          : {
                              borderColor: 'var(--lc-border)',
                              backgroundColor: 'var(--lc-bg-elevated)',
                              color: 'var(--lc-text-muted)',
                            }
                      }
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(paginated.totalPages, p + 1))}
                  disabled={paginated.page >= paginated.totalPages}
                  className="rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
                  style={{
                    borderColor: 'var(--lc-border-strong)',
                    backgroundColor: 'var(--lc-bg-elevated)',
                    color: 'var(--lc-text-strong)',
                  }}
                >
                  Next &rarr;
                </button>
              </nav>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
