import { useMemo, useState } from 'react';
import { Search, Star, GitFork, Github, ExternalLink, Pin, AlertCircle } from 'lucide-react';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { githubStaticData, languageColors, pinnedRepoNames, type RepoStat } from '../data/github';
import { GitHubActivityChart } from './GitHubActivityChart';
import { Reveal } from './Reveal';
import { cn } from '../utils';

type SortMode = 'updated' | 'stars' | 'name';

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return 'Recently';
  const diff = Date.now() - then;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function RepoSkeleton() {
  return (
    <div className="card p-5" aria-hidden="true">
      <div className="skeleton h-4 w-1/2 rounded" />
      <div className="skeleton mt-3 h-3 w-full rounded" />
      <div className="skeleton mt-2 h-3 w-3/4 rounded" />
      <div className="mt-4 flex gap-4">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-3 w-20 rounded" />
      </div>
    </div>
  );
}

function RepoCard({ repo }: { repo: RepoStat }) {
  const pinned = pinnedRepoNames.some((n) => n.toLowerCase() === repo.name.toLowerCase());
  const dotColor = repo.language ? (languageColors[repo.language] ?? '#94a3b8') : null;

  return (
    <article className="card card-hover flex flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-heading text-base font-semibold text-primary-text">
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            {repo.name}
          </a>
        </h3>
        {pinned ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            <Pin className="h-3 w-3" aria-hidden="true" />
            Featured
          </span>
        ) : null}
      </div>

      <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-secondary-text">
        {repo.description ?? 'No description provided.'}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-text">
        {repo.language ? (
          <span className="inline-flex items-center gap-1.5">
            {dotColor ? (
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dotColor }} aria-hidden="true" />
            ) : null}
            {repo.language}
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1">
          <Star className="h-3.5 w-3.5" aria-hidden="true" />
          {repo.stars}
          <span className="sr-only">stars</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
          {repo.forks}
          <span className="sr-only">forks</span>
        </span>
        <span>Updated {relativeTime(repo.updatedAt)}</span>
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-line pt-3.5 text-sm">
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-secondary-text transition-colors hover:text-primary-text"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          Repository
        </a>
        {repo.homepage ? (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Live Demo
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function GitHubProjects() {
  const { visibleRepos, status, notice, rateLimited, fetchedAt } = useGitHubRepos();
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState<string>('All');
  const [sort, setSort] = useState<SortMode>('updated');

  const loading = status === 'loading';

  const languageOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of visibleRepos) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [visibleRepos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = visibleRepos.filter((r) => {
      const matchesQuery =
        !q || r.name.toLowerCase().includes(q) || (r.description ?? '').toLowerCase().includes(q);
      const matchesLang = language === 'All' || r.language === language;
      return matchesQuery && matchesLang;
    });
    list = [...list];
    if (sort === 'stars') list.sort((a, b) => b.stars - a.stars);
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    // Keep pinned repos first regardless of sort
    const pinnedSet = new Set(pinnedRepoNames.map((n) => n.toLowerCase()));
    return [...list.filter((r) => pinnedSet.has(r.name.toLowerCase())), ...list.filter((r) => !pinnedSet.has(r.name.toLowerCase()))];
  }, [visibleRepos, query, language, sort]);

  return (
    <section className="px-5 pb-16 pt-28">
      <div className="mx-auto w-full max-w-4xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">GitHub</p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-primary-text sm:text-4xl">
            All Repositories
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-secondary-text">
            Public repositories from{' '}
            <a
              href={githubStaticData.profileLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-2 hover:underline"
            >
              @dvijdhake01
            </a>
            , fetched live from the GitHub API. Forks are excluded; featured projects are pinned.
          </p>
        </Reveal>

        {notice ? (
          <div
            role="status"
            className="mt-6 flex items-start gap-2.5 rounded-lg border border-line bg-surface-secondary px-4 py-3 text-sm text-secondary-text"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p>
              {notice}
              {fetchedAt ? (
                <> Last updated {new Date(fetchedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}.</>
              ) : null}
            </p>
          </div>
        ) : null}

        {/* Search + sort */}
        <Reveal className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search repositories</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-text" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repositories…"
                className="w-full rounded-full border border-line bg-surface-card py-2.5 pl-9 pr-4 text-sm text-primary-text placeholder:text-muted-text focus:border-[var(--accent)] focus:outline-none"
                aria-label="Search repositories"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-secondary-text">
              <span className="sr-only">Sort repositories</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="rounded-full border border-line bg-surface-card px-3.5 py-2.5 text-sm text-primary-text focus:border-[var(--accent)] focus:outline-none"
                aria-label="Sort repositories"
              >
                <option value="updated">Recently updated</option>
                <option value="stars">Most stars</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </label>
          </div>

          {/* Language filter */}
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by language">
            <button
              type="button"
              onClick={() => setLanguage('All')}
              aria-pressed={language === 'All'}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                language === 'All'
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                  : 'border-line text-secondary-text hover:border-line-strong hover:text-primary-text',
              )}
            >
              All ({visibleRepos.length})
            </button>
            {languageOptions.map(([lang, count]) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors',
                  language === lang
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                    : 'border-line text-secondary-text hover:border-line-strong hover:text-primary-text',
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: languageColors[lang] ?? '#94a3b8' }}
                  aria-hidden="true"
                />
                {lang} ({count})
              </button>
            ))}
          </div>
        </Reveal>

        {/* Results */}
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-text" role="status" aria-live="polite">
          {loading
            ? 'Loading repositories…'
            : `${filtered.length} repositor${filtered.length === 1 ? 'y' : 'ies'}${rateLimited ? ' · cached (rate limited)' : ''}`}
        </p>

        {loading ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <RepoSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-line px-6 py-12 text-center">
            <p className="text-sm text-secondary-text">No repositories match your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setLanguage('All');
              }}
              className="mt-3 text-sm font-medium text-accent hover:text-[var(--accent-hover)]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {filtered.map((repo) => (
              <RepoCard key={repo.id ?? repo.name} repo={repo} />
            ))}
          </div>
        )}

        {/* Recent public activity — self-rendered from the public events API.
            (Replaces the defunct third-party contribution-graph embed.) */}
        <GitHubActivityChart />

        <p className="mt-8 text-center text-xs text-muted-text">
          Data from the public GitHub API (no token). Cached for 10 minutes; stale data is shown transparently
          when the API is rate-limited.
        </p>
      </div>
    </section>
  );
}
