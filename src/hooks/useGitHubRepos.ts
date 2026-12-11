import { useEffect, useMemo, useState } from 'react';
import {
  githubStaticData,
  pinnedRepoNames,
  repoDemoOverrides,
  type RepoStat,
} from '../data/github';

const CACHE_KEY = 'gh_repos_full_cache_v2';
const USER_CACHE_KEY = 'gh_user_cache_v2';
const CACHE_TTL_MS = 1000 * 60 * 10; // 10 minutes
const API_BASE = 'https://api.github.com';

export type GitHubStatus = 'loading' | 'ready' | 'cached' | 'error';

export interface GitHubData {
  user: {
    publicRepos: number;
    followers: number;
    following: number;
    createdAt: string | null;
  } | null;
  repos: RepoStat[];
  status: GitHubStatus;
  notice: string | null;
  fetchedAt: number | null;
  rateLimited: boolean;
}

interface CachedPayload<T> {
  timestamp: number;
  data: T;
}

function readCache<T>(key: string): CachedPayload<T> | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload<T>;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ timestamp: Date.now(), data } satisfies CachedPayload<T>));
  } catch {
    // quota exceeded / storage unavailable — cache is best-effort only
  }
}

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

function mapRepo(r: GitHubApiRepo): RepoStat {
  const key = r.name.toLowerCase();
  return {
    id: r.id,
    name: r.name,
    description: r.description,
    stars: r.stargazers_count ?? 0,
    forks: r.forks_count ?? 0,
    language: r.language,
    updatedAt: r.updated_at,
    url: r.html_url,
    homepage: repoDemoOverrides[key] ?? r.homepage ?? null,
    isFork: r.fork,
  };
}

/** Parse the `Link` response header for the rel="next" page URL. */
function nextPageUrl(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  const parts = linkHeader.split(',');
  for (const part of parts) {
    const match = part.match(/<([^>]+)>;\s*rel="next"/);
    if (match) return match[1];
  }
  return null;
}

async function fetchAllRepos(signal: AbortSignal): Promise<GitHubApiRepo[]> {
  const all: GitHubApiRepo[] = [];
  let url: string | null = `${API_BASE}/users/dvijdhake01/repos?per_page=100&sort=updated`;
  let safety = 0;
  while (url && safety < 10) {
    safety += 1;
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    });
    if (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0') {
      throw new RateLimitError();
    }
    if (!res.ok) throw new Error(`GitHub API request failed (${res.status})`);
    const page = (await res.json()) as GitHubApiRepo[];
    if (Array.isArray(page)) all.push(...page);
    url = nextPageUrl(res.headers.get('link'));
  }
  return all;
}

class RateLimitError extends Error {
  constructor() {
    super('GitHub API rate limit reached');
    this.name = 'RateLimitError';
  }
}

const FALLBACK_USER = {
  publicRepos: githubStaticData.fallbackRepos.length,
  followers: 0,
  following: 0,
  createdAt: null,
};

export function useGitHubRepos() {
  const [data, setData] = useState<GitHubData>({
    user: null,
    repos: [],
    status: 'loading',
    notice: null,
    fetchedAt: null,
    rateLimited: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let cancelled = false;

    const showCached = (notice: string, rateLimited = false) => {
      if (cancelled) return;
      const cachedRepos = readCache<RepoStat[]>(CACHE_KEY);
      const cachedUser = readCache<GitHubData['user']>(USER_CACHE_KEY);
      if (cachedRepos) {
        setData({
          user: cachedUser?.data ?? FALLBACK_USER,
          repos: cachedRepos.data,
          status: 'cached',
          notice,
          fetchedAt: cachedRepos.timestamp,
          rateLimited,
        });
      } else {
        setData({
          user: FALLBACK_USER,
          repos: githubStaticData.fallbackRepos,
          status: 'error',
          notice,
          fetchedAt: null,
          rateLimited,
        });
      }
    };

    const load = async () => {
      // 1) Warm cache first (instant render, background refresh below)
      const cachedRepos = readCache<RepoStat[]>(CACHE_KEY);
      const cachedUser = readCache<GitHubData['user']>(USER_CACHE_KEY);
      if (cachedRepos && !cancelled) {
        setData({
          user: cachedUser?.data ?? FALLBACK_USER,
          repos: cachedRepos.data,
          status: 'cached',
          notice: null,
          fetchedAt: cachedRepos.timestamp,
          rateLimited: false,
        });
        return; // fresh enough — skip network on this mount
      }

      try {
        const [userRes, repos] = await Promise.all([
          fetch(`${API_BASE}/users/dvijdhake01`, {
            headers: { Accept: 'application/vnd.github+json' },
            signal,
          }),
          fetchAllRepos(signal),
        ]);

        if (userRes.status === 403 && userRes.headers.get('x-ratelimit-remaining') === '0') {
          throw new RateLimitError();
        }
        if (!userRes.ok) throw new Error(`GitHub API request failed (${userRes.status})`);
        const u = (await userRes.json()) as {
          public_repos?: number;
          followers?: number;
          following?: number;
          created_at?: string;
        };

        const user = {
          publicRepos: u.public_repos ?? repos.length,
          followers: u.followers ?? 0,
          following: u.following ?? 0,
          createdAt: u.created_at ?? null,
        };
        const mapped = repos.map(mapRepo);

        if (!cancelled) {
          writeCache(CACHE_KEY, mapped);
          writeCache(USER_CACHE_KEY, user);
          setData({
            user,
            repos: mapped,
            status: 'ready',
            notice: null,
            fetchedAt: Date.now(),
            rateLimited: false,
          });
        }
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        if (err instanceof RateLimitError) {
          showCached('GitHub API rate limit reached — showing cached repository data.', true);
        } else {
          showCached('Could not reach the GitHub API — showing cached repository data.');
        }
      }
    };

    void load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  /** Non-fork repos with manually pinned featured repos first. */
  const visibleRepos = useMemo(() => {
    const nonForks = data.repos.filter((r) => !r.isFork);
    const pinned = pinnedRepoNames
      .map((name) => nonForks.find((r) => r.name.toLowerCase() === name.toLowerCase()))
      .filter((r): r is RepoStat => Boolean(r));
    const rest = nonForks.filter(
      (r) => !pinnedRepoNames.some((n) => n.toLowerCase() === r.name.toLowerCase()),
    );
    return [...pinned, ...rest];
  }, [data.repos]);

  const totalStars = useMemo(
    () => visibleRepos.reduce((sum, r) => sum + r.stars, 0),
    [visibleRepos],
  );
  const languages = useMemo(
    () => new Set(visibleRepos.map((r) => r.language).filter(Boolean) as string[]),
    [visibleRepos],
  );

  return { ...data, visibleRepos, totalStars, languageCount: languages.size };
}
