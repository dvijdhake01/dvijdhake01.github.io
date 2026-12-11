import { arcadeMilestone, skillBadges, googleSkillsLink } from '../data/achievements';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { ExternalLink } from 'lucide-react';

export function Achievements() {
  return (
    <section id="achievements" className="px-5 py-12">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Google Cloud Arcade"
          intro="Milestone 3 of the Google Cloud Arcade program, earned through hands-on labs and challenges."
        />

        <Reveal>
          <div className="card p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {arcadeMilestone.title}
            </p>
            <h3 className="mt-2 font-heading text-xl font-semibold text-primary-text">
              {arcadeMilestone.subtitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary-text">
              {arcadeMilestone.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {skillBadges.map((badge) => (
                <li key={badge.name} className="flex items-start gap-2.5 text-sm text-secondary-text">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span>
                    <span className="text-primary-text">{badge.name}</span>
                    <span className="text-muted-text"> — {badge.category}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs leading-relaxed text-muted-text">
                These 8 skill badges are hands-on learning achievements from the Google Cloud Arcade program.
                They are skill badges earned through completing labs — not professional certifications.
              </p>
              <a
                href={googleSkillsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
              >
                View Google Skills Profile
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
