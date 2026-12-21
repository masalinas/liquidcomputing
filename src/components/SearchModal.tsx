import { useEffect, useRef, useState } from 'react';

interface PagefindResultData {
  url: string;
  excerpt: string;
  meta?: {
    title?: string;
    phase?: string;
  };
}

interface PagefindSearchResponse {
  results: Array<{
    id: string;
    data: () => Promise<PagefindResultData>;
  }>;
}

interface PagefindModule {
  init?: () => Promise<void>;
  search: (query: string) => Promise<PagefindSearchResponse>;
}

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PagefindResultData[]>([]);
  const [loading, setLoading] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const pagefindRef = useRef<PagefindModule | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const ensurePagefind = async () => {
    if (pagefindRef.current || unavailable) return;
    try {
      const pagefindPath = '/pagefind/pagefind.js';
      const mod = (await import(/* @vite-ignore */ pagefindPath)) as PagefindModule;
      if (typeof mod.init === 'function') {
        await mod.init();
      }
      pagefindRef.current = mod;
    } catch {
      setUnavailable(true);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    void ensurePagefind();
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const handle = window.setTimeout(async () => {
      await ensurePagefind();
      const pf = pagefindRef.current;
      if (!pf || cancelled) {
        if (!cancelled) setLoading(false);
        return;
      }
      try {
        const response = await pf.search(trimmed);
        const top = response.results.slice(0, 10);
        const hydrated = await Promise.all(top.map((r) => r.data()));
        if (!cancelled) {
          setResults(hydrated);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setResults([]);
          setLoading(false);
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  }, [open, query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open search (Command K or Control K)"
        className="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
        style={{
          borderColor: 'var(--lc-border)',
          backgroundColor: 'var(--lc-surface)',
          color: 'var(--lc-text-muted)',
        }}
      >
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd
          className="hidden rounded border px-1 py-0.5 font-mono text-[10px] sm:inline"
          style={{ borderColor: 'var(--lc-border)', color: 'var(--lc-text-muted)' }}
        >
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Liquid Computing"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              borderColor: 'var(--lc-border-strong)',
              backgroundColor: 'var(--lc-bg-elevated)',
            }}
          >
            <div
              className="flex items-center gap-3 border-b px-4 py-3"
              style={{ borderColor: 'var(--lc-border)' }}
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--lc-liquid)' }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ideas, PoCs, products, and docs (e.g. Keycloak, Node-RED)..."
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: 'var(--lc-text-strong)' }}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded border px-1.5 py-0.5 font-mono text-[10px] cursor-pointer"
                style={{ borderColor: 'var(--lc-border)', color: 'var(--lc-text-muted)' }}
              >
                ESC
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {unavailable ? (
                <div className="p-6 text-center text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                  <p className="mb-1 font-semibold" style={{ color: 'var(--lc-text-strong)' }}>
                    Static search index is generated at build time.
                  </p>
                  <p>
                    Run <code className="font-mono">npm run build &amp;&amp; npm run preview</code>{' '}
                    to query the Pagefind index locally.
                  </p>
                </div>
              ) : !query.trim() ? (
                <div className="p-6 text-center text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                  Type a keyword to search across all Vapor ideas, Liquid PoCs, Solid products, and documentation.
                </div>
              ) : loading ? (
                <div className="p-6 text-center text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                  Searching...
                </div>
              ) : results.length === 0 ? (
                <div className="p-6 text-center text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                  No results found for <strong style={{ color: 'var(--lc-text-strong)' }}>"{query}"</strong>.
                </div>
              ) : (
                <ul className="space-y-2">
                  {results.map((item) => (
                    <li key={item.url}>
                      <a
                        href={item.url}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl border p-3 transition-colors"
                        style={{
                          borderColor: 'var(--lc-border)',
                          backgroundColor: 'var(--lc-surface)',
                        }}
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold" style={{ color: 'var(--lc-text-strong)' }}>
                            {item.meta?.title ?? item.url}
                          </span>
                          {item.meta?.phase && (
                            <span
                              className="rounded px-1.5 py-0.5 font-mono text-[10px] uppercase"
                              style={{
                                backgroundColor: 'var(--lc-liquid-soft)',
                                color: 'var(--lc-liquid)',
                              }}
                            >
                              {item.meta.phase}
                            </span>
                          )}
                        </div>
                        <p
                          className="text-xs leading-relaxed [&_mark]:rounded [&_mark]:bg-cyan-500/25 [&_mark]:px-0.5 [&_mark]:text-inherit"
                          style={{ color: 'var(--lc-text-muted)' }}
                          dangerouslySetInnerHTML={{ __html: item.excerpt }}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
