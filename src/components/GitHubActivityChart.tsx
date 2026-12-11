import { useMemo } from 'react';
import { Activity, ExternalLink } from 'lucide-react';
import { useGitHubActivity, eventTypeLabel, type ActivityDay } from '../hooks/useGitHubActivity';
import { githubStaticData } from '../data/github';
import { Reveal } from './Reveal';
import { cn } from '../utils';

/** Contribution-calendar link — the complete official history lives here. */
const CONTRIBUTIONS_URL = `https://github.com/${githubStaticData.username}?tab=overview`;

const BAR_W = 22;
const BAR_GAP = 6;
const CHART_H = 104;
const PAD_TOP = 6;
const PAD_BOTTOM = 22;
const PAD_X = 4;

function levelFor(count: number, max: number): number {
  if (count === 0) return 0;
  if (max <= 1) return count >= 1 ? 2 : 0;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

const LEVEL_FILL = ['var(--surface-secondary)', 'var(--accent-soft)', 'rgba(99,102,241,0.35)', 'rgba(99,102,241,0.65)', 'var(--accent)'];

function friendlyTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function ActivityBars({ days }: { days: ActivityDay[] }) {
  const max = useMemo(() => Math.max(...days.map((d) => d.count), 0), [days]);
  const innerH = CHART_H - PAD_TOP - PAD_BOTTOM;
  const width = PAD_X * 2 + days.length * BAR_W + Math.max(0, days.length - 1) * BAR_GAP;

  return (
    <svg
      viewBox={`0 0 ${width} ${CHART_H}`}
      className="w-full"
      role="img"
      aria-label={`Bar chart of public GitHub events per day for the last ${days.length} days. ${days
        .map((d) => `${d.label}: ${d.count}`)
        .join(', ')}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* baseline */}
      <line
        x1={PAD_X}
        x2={width - PAD_X}
        y1={PAD_TOP + innerH}
        y2={PAD_TOP + innerH}
        stroke="var(--surface-border)"
        strokeWidth="1"
      />
      {days.map((day, i) => {
        const x = PAD_X + i * (BAR_W + BAR_GAP);
        const h = max === 0 ? 2 : Math.max(2, (day.count / max) * innerH);
        const y = PAD_TOP + innerH - h;
        const showLabel = i === 0 || i === Math.floor(days.length / 2) || i === days.length - 1;
        return (
          <g key={day.dateKey}>
            <rect
              x={x}
              y={y}
              width={BAR_W}
              height={h}
              rx={3}
              fill={LEVEL_FILL[levelFor(day.count, max)]}
              stroke="var(--surface-border)"
              strokeWidth="0.5"
            >
              <title>{`${day.label} — ${day.count} public event${day.count === 1 ? '' : 's'}`}</title>
            </rect>
            {showLabel ? (
              <text
                x={x + BAR_W / 2}
                y={CHART_H - 6}
                textAnchor="middle"
                fontSize="9"
                fill="var(--text-muted)"
                fontFamily="'JetBrains Mono', monospace"
              >
                {day.label.split(',')[1]?.trim() ?? day.label}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function ActivitySkeleton() {
  return (
    <div aria-hidden="true">
      <div className="flex h-[104px] items-end gap-1.5 px-1">
        {[38, 62, 24, 80, 45, 70, 30, 55, 90, 40, 65, 28, 75, 50].map((h, i) => (
          <div key={i} className="skeleton flex-1 rounded-t" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <div className="skeleton h-3 w-2/3 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-3 w-3/5 rounded" />
      </div>
    </div>
  );
}

/**
 * Self-rendered "recent public activity" — replaces the defunct third-party
 * contribution-graph embed. Data: public GitHub events API (no token).
 * This is NOT the complete contribution history; the full calendar is linked.
 */
export function GitHubActivityChart() {
  const { status, events, days, windowDays, totalEvents, typeCounts, notices } = useGitHubActivity();

  const topTypes = useMemo(
    () =>
      Object.entries(typeCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4),
    [typeCounts],
  );

  const hasData = events.length > 0;

  return (
    <Reveal className="mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="inline-flex items-center gap-2 font-heading text-lg font-semibold text-primary-text">
          <Activity className="h-4 w-4 text-accent" aria-hidden="true" />
          Recent public activity
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-text">
          Last {windowDays} days
        </span>
      </div>

      <div className="card mt-4 p-5 sm:p-6">
        {status === 'loading' ? (
          <ActivitySkeleton />
        ) : status === 'error' || !hasData ? (
          <div className="py-2 text-center">
            <p className="text-sm text-secondary-text">
              {notices ?? 'Recent public activity is unavailable right now.'}
            </p>
            <a
              href={CONTRIBUTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
            >
              View the full contribution calendar on GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <>
            <ActivityBars days={days} />

            {/* Legend / totals */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-secondary-text">
              <span>
                <span className="font-heading text-sm font-semibold text-primary-text">{totalEvents}</span>{' '}
                public events
              </span>
              {topTypes.map(([type, n]) => (
                <span key={type} className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  {eventTypeLabel(type)} · {n}
                </span>
              ))}
            </div>

            {/* Recent events list */}
            <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
              {events.slice(0, 5).map((e) => (
                <li key={e.id} className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate text-secondary-text">
                    <span className="text-primary-text">{eventTypeLabel(e.type)}</span> to{' '}
                    <a
                      href={e.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
                    >
                      {e.repoName.replace(/.*\//, '')}
                    </a>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-muted-text">{friendlyTime(e.createdAt)}</span>
                </li>
              ))}
            </ul>

            {notices ? <p className="mt-4 text-xs text-muted-text">{notices}</p> : null}
          </>
        )}

        {/* Honesty caption + full-calendar link (always visible) */}
        <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted-text">
          Recent <span className="text-secondary-text">public</span> events only (pushes, creates, stars and similar
          activity from the public GitHub events feed) — not a complete contribution history, and private
          contributions are never shown.{' '}
          <a
            href={CONTRIBUTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn('inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-[var(--accent-hover)]')}
          >
            View the full contribution calendar
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </p>
      </div>
    </Reveal>
  );
}
