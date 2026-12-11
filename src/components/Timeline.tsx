import { timelineMilestones } from '../data/timeline';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Timeline() {
  return (
    <section id="journey" className="px-5 py-12">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading
          eyebrow="Journey"
          title="Learning Timeline"
          intro="Education, academic projects and cloud exploration — the path so far, in order."
        />

        <ol className="relative space-y-10 border-l border-line pl-8 ml-2">
          {timelineMilestones.map((milestone, i) => (
            <Reveal as="li" key={milestone.title} delay={i * 0.04} className="relative">
              {/* Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-line-strong bg-surface"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-heading text-base font-semibold text-primary-text">
                  {milestone.title}
                </h3>
                {milestone.badge ? (
                  <span className="rounded-full border border-[var(--surface-border-strong)] bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    {milestone.badge}
                  </span>
                ) : null}
              </div>

              {(milestone.period || milestone.institution) ? (
                <p className="mt-1 font-mono text-xs text-muted-text">
                  {[milestone.period, milestone.institution].filter(Boolean).join(' · ')}
                </p>
              ) : null}

              <p className="mt-2 text-sm leading-relaxed text-secondary-text">{milestone.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
