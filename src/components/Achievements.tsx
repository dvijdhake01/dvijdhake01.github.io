import { useEffect, useState } from 'react';
import { arcadeMilestone, skillBadges, googleSkillsLink, type AchievementBadge } from '../data/achievements';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { ExternalLink, Award } from 'lucide-react';
import { assetUrl } from '../utils/asset';
import { cn } from '../utils';

const CATEGORY_STYLE: Record<string, string> = {
  'Cloud Infrastructure': 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
  'Containers & Kubernetes': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
  'Serverless Computing': 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  'Data Engineering': 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
  'Cloud Security': 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
  DevOps: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  'Artificial Intelligence': 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300',
};

/** Earned badge image when a genuine asset exists; otherwise a designed monogram tile. */
function BadgeArtwork({ badge }: { badge: AchievementBadge }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!badge.image) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setOk(true);
    };
    img.onerror = () => {
      if (!cancelled) setOk(false);
    };
    img.src = assetUrl(badge.image.replace(/^\//, ''));
    return () => {
      cancelled = true;
    };
  }, [badge.image]);

  if (badge.image && ok) {
    return (
      <img
        src={assetUrl(badge.image.replace(/^\//, ''))}
        alt={`${badge.name} badge`}
        loading="lazy"
        className="h-14 w-14 shrink-0 rounded-xl border border-line bg-surface-card object-contain p-1.5"
      />
    );
  }

  const initials = badge.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-bold tracking-tight',
        CATEGORY_STYLE[badge.category] ?? 'bg-accent-soft text-accent',
      )}
    >
      {initials}
    </span>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Google Cloud Arcade."
          intro="Milestone 3 of the Google Cloud Arcade program, earned through hands-on labs and challenges."
        />

        {/* Milestone 3 — featured showcase */}
        <Reveal>
          <div className="card overflow-hidden">
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex shrink-0 items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-20 w-20 items-center justify-center rounded-2xl border border-line bg-accent-soft"
                >
                  <Award className="h-9 w-9 text-accent" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {arcadeMilestone.title}
                </p>
                <h3 className="mt-1.5 font-heading text-2xl font-semibold text-primary-text">
                  {arcadeMilestone.subtitle}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary-text">
                  {arcadeMilestone.description} Hands-on labs across Terraform, Kubernetes, Cloud Run,
                  BigQuery, IAM and cloud security fundamentals.
                </p>
              </div>
              <a
                href={googleSkillsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] sm:self-center"
              >
                Verify on Google Skills
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Skill badge showcase */}
            <div className="border-t border-line bg-surface-secondary/60 p-6 sm:p-8">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-secondary-text">
                {skillBadges.length} skill badges earned
              </h4>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {skillBadges.map((badge, i) => (
                  <Reveal key={badge.name} delay={i * 0.04}>
                    <li className="card card-hover flex h-full flex-col gap-3 p-4">
                      <BadgeArtwork badge={badge} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-snug text-primary-text">{badge.name}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-text">
                          {badge.category}
                        </p>
                        <a
                          href={badge.verificationUrl ?? googleSkillsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
                        >
                          Verify badge
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>

              <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-muted-text">
                These {skillBadges.length} skill badges are hands-on learning achievements from the Google
                Cloud Arcade program — earned through completing labs. They are skill badges, not
                professional certifications.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
