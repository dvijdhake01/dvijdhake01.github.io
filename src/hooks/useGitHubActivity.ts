import { useEffect, useState } from 'react';

const CACHE_KEY = 'gh_events_cache_v1';
const CACHE_TTL_MS = 1000 * 60 * 10; // 10 minutes — matches the repos cache
const API_BASE = 'https://api.github.com';

export type ActivityStatus = 'loading' | 'ready' | 'cached' | 'error';

export interface ActivityEvent {
  /** Stable event id from the API */
  id: string;
  /** e.g. PushEvent, CreateEvent, WatchEvent, PullRequestEvent */
  type: string;
  /** ISO timestamp */
  createdAt: string;
  repoName: string;
  repoUrl: string;
}

export interface ActivityDay {
  /** Local calendar day key: YYYY-MM-DD */
  dateKey: string;
  /** Human label, e.g. "Mon, Dec 8" */
  label: string;
  count: number;
}

export interface GitHubActivity {
  status: ActivityStatus;
  /** Recent public events, newest first (max 100 — GitHub API page size) */
  events: ActivityEvent[];
  /** Events per day for the last N days, oldest → newest (zero-filled) */
  days: ActivityDay[];
  /** Days covered by `days` (e.g. 14) */
  windowDays: number;
  totalEvents: number;
  /** Distinct event types seen in the window, e.g. { PushEvent: 12, ... } */
  typeCounts: Record<string, number>;
  notices: string | null;
  rateLimited: boolean;
  fetchedAt: number | null;
}

const WINDOW_DAYS = 14;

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

interface GitHubApiEvent {
  id: string;
  type: string;
  created_at: string;
  repo?: { name?: string; url?: string } | null;
}

class RateLimitError extends Error {
  constructor() {
    super('GitHub API rate limit reached');
    this.name = 'RateLimitError';
  }
}

function dayKeyOf(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildDays(events: ActivityEvent[], windowDays: number): ActivityDay[] {
  const counts = new Map<string, number>();
  for (const e of events) {
    const d = new Date(e.createdAt);
    if (Number.isNaN(d.getTime())) continue;
    const key = dayKeyOf(d);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const days: ActivityDay[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = windowDays - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      dateKey: dayKeyOf(d),
      label: d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }),
      count: counts.get(dayKeyOf(d)) ?? 0,
    });
  }
  return days;
}

function summarize(events: ActivityEvent[]): Pick<GitHubActivity, 'days' | 'totalEvents' | 'typeCounts'> {
  const typeCounts: Record<string, number> = {};
  for (const e of events) typeCounts[e.type] = (typeCounts[e.type] ?? 0) + 1;
  return { days: buildDays(events, WINDOW_DAYS), totalEvents: events.length, typeCounts };
}

async function assertOk(res: Response) {
  if (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0') {
    throw new RateLimitError();
  }
  if (!res.ok) throw new Error(`GitHub API request failed (${res.status})`);
}

/**
 * Recent *public* GitHub activity for dvijdhake01 from
 * GET /users/dvijdhake01/events/public (unauthenticated, no token).
 *
 * IMPORTANT: this is NOT the full contribution history. The public events
 * feed only exposes recent public activity (API returns at most the most
 * recent ~300 events / 90 days, and private contributions never appear).
 * The UI labels it accordingly and links to the real contribution calendar.
 */
export function useGitHubActivity(): GitHubActivity {
  const [data, setData] = useState<GitHubActivity>(() => ({
    status: 'loading',
    events: [],
    days: buildDays([], WINDOW_DAYS),
    windowDays: WINDOW_DAYS,
    totalEvents: 0,
    typeCounts: {},
    notices: null,
    rateLimited: false,
    fetchedAt: null,
  }));

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let cancelled = false;

    const applyEvents = (
      events: ActivityEvent[],
      status: ActivityStatus,
      notices: string | null,
      rateLimited: boolean,
      fetchedAt: number | null,
    ) => {
      if (cancelled) return;
      setData({
        status,
        events,
        ...summarize(events),
        windowDays: WINDOW_DAYS,
        notices,
        rateLimited,
        fetchedAt,
      });
    };

    const load = async () => {
      // 1) Warm cache renders instantly; skip the network while fresh.
      const cached = readCache<ActivityEvent[]>(CACHE_KEY);
      if (cached) {
        applyEvents(cached.data, 'cached', null, false, cached.timestamp);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/users/dvijdhake01/events/public?per_page=100`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal,
        });
        await assertOk(res);
        const raw = (await res.json()) as GitHubApiEvent[];
        const events: ActivityEvent[] = (Array.isArray(raw) ? raw : [])
          .filter((e) => e && e.type && e.created_at && e.repo?.name)
          .map((e) => ({
            id: e.id,
            type: e.type,
            createdAt: e.created_at,
            repoName: e.repo!.name!,
            repoUrl: `https://github.com/${e.repo!.name!}`,
          }))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        writeCache(CACHE_KEY, events);
        applyEvents(events, 'ready', null, false, Date.now());
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        const stale = readCache<ActivityEvent[]>(CACHE_KEY);
        // Cache may be expired at this point; still prefer stale data over nothing.
        let fallback: ActivityEvent[] | null = stale?.data ?? null;
        if (!fallback) {
          try {
            const raw = sessionStorage.getItem(CACHE_KEY);
            if (raw) fallback = (JSON.parse(raw) as CachedPayload<ActivityEvent[]>).data;
          } catch {
            fallback = null;
          }
        }
        const rateLimited = err instanceof RateLimitError;
        const message = rateLimited
          ? 'GitHub API rate limit reached — showing cached recent activity.'
          : 'Could not reach the GitHub API — showing cached recent activity.';
        if (fallback && fallback.length > 0) {
          applyEvents(fallback, 'cached', message, rateLimited, stale?.timestamp ?? null);
        } else {
          applyEvents([], 'error', message, rateLimited, null);
        }
      }
    };

    void load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return data;
}

/** Human-readable label for an event type, e.g. PushEvent → "Pushed" */
export function eventTypeLabel(type: string): string {
  switch (type) {
    case 'PushEvent':
      return 'Pushed';
    case 'CreateEvent':
      return 'Created';
    case 'WatchEvent':
      return 'Starred';
    case 'ForkEvent':
      return 'Forked';
    case 'PullRequestEvent':
      return 'Opened a pull request';
    case 'PullRequestReviewEvent':
      return 'Reviewed code';
    case 'IssuesEvent':
      return 'Opened an issue';
    case 'IssueCommentEvent':
      return 'Commented';
    case 'ReleaseEvent':
      return 'Released';
    case 'DeleteEvent':
      return 'Deleted';
    default:
      return type.replace(/Event$/, '');
  }
}
