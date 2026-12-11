import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, Cloud, Trophy, FolderGit2, CalendarDays, type LucideIcon } from 'lucide-react';
import { timelineMilestones, type TimelineCategory, type TimelineMilestone } from '../data/timeline';
import { assetUrl } from '../utils/asset';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { cn } from '../utils';

const FILTERS: Array<'All' | TimelineCategory> = ['All', 'Education', 'Projects', 'Cloud', 'Achievements'];

const CATEGORY_DOT: Record<TimelineCategory, string> = {
  Education: '#4f46e5',
  Projects: '#0284c7',
  Cloud: '#d97706',
  Achievements: '#059669',
};

const CATEGORY_ICON: Record<TimelineCategory, LucideIcon> = {
  Education: GraduationCap,
  Projects: FolderGit2,
  Cloud: Cloud,
  Achievements: Trophy,
};

/** Probes an optional logo asset; renders nothing when the asset is absent. */
function MilestoneLogo({ logo, alt }: { logo?: string; alt?: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!logo) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setOk(true);
    };
    img.onerror = () => {
      if (!cancelled) setOk(false);
    };
    img.src = assetUrl(logo.replace(/^\//, ''));
    return () => {
      cancelled = true;
    };
  }, [logo]);

  if (!logo || !ok) return null;
  return (
    <img
      src={assetUrl(logo.replace(/^\//, ''))}
      alt={alt ?? ''}
      className="h-8 w-8 shrink-0 rounded-lg border border-line bg-surface-card object-contain p-1"
      loading="lazy"
    />
  );
}

function MilestoneCard({ milestone }: { milestone: TimelineMilestone }) {
  const Icon = CATEGORY_ICON[milestone.category];
  const meta = [milestone.date, milestone.period, milestone.institution].filter(Boolean);

  return (
    <div className="card card-hover flex gap-4 p-5">
      <div className="flex flex-col items-center gap-2">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-secondary"
        >
          <Icon className="h-4.5 w-4.5 text-secondary-text" style={{ width: 18, height: 18 }} />
        </span>
        <MilestoneLogo logo={milestone.logo} alt={milestone.logoAlt} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-heading text-lg font-semibold leading-snug text-primary-text">
            {milestone.title}
          </h3>
          {milestone.badge ? (
            <span className="rounded-full border border-[var(--surface-border-strong)] bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              {milestone.badge}
            </span>
          ) : null}
        </div>

        {meta.length > 0 ? (
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-text">
            {milestone.date ? (
              <span className="inline-flex items-center gap-1 font-medium text-secondary-text">
                <CalendarDays className="h-3 w-3" aria-hidden="true" />
                {milestone.date}
              </span>
            ) : null}
            <span>{meta.join(' · ')}</span>
          </p>
        ) : null}

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary-text">
          {milestone.description}
        </p>

        <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-text">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: CATEGORY_DOT[milestone.category] }}
          />
          {milestone.category}
        </p>
      </div>
    </div>
  );
}

export function Timeline() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const reduced = usePrefersReducedMotion();

  const filtered = useMemo(
    () => (filter === 'All' ? timelineMilestones : timelineMilestones.filter((m) => m.category === filter)),
    [filter],
  );

  return (
    <section id="journey" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Journey"
          title="My journey so far."
          intro="Education, academic projects and cloud exploration — the path so far, in order."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter journey by category">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  filter === f
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                    : 'border-line text-secondary-text hover:border-line-strong hover:text-primary-text',
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ol layout={!reduced} className="grid gap-4 lg:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((milestone) => (
              <motion.li
                key={milestone.title}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <MilestoneCard milestone={milestone} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ol>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-text">No milestones in this category yet.</p>
        ) : null}
      </div>
    </section>
  );
}
