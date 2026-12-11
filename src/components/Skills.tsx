import { skillCategories } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';
import { cn } from '../utils';

export function Skills() {
  return (
    <section id="skills" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Toolbox"
          title="My digital toolbox."
          intro="The technologies I use to turn ideas into reality."
        />

        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.05}>
              <div className="card card-hover h-full p-5">
                <h3 className="font-heading text-base font-semibold text-primary-text">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-1">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-surface-secondary"
                    >
                      <span className="transition-transform duration-200 group-hover:scale-110">
                        <TechIcon
                          name={skill.name}
                          brandColor
                          className="h-5 w-5 shrink-0"
                        />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-primary-text">
                        {skill.name}
                      </span>
                      <span
                        className={cn(
                          'shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                          skill.usage === 'project'
                            ? 'border-[var(--accent)] bg-accent-soft text-accent'
                            : 'border-line text-secondary-text',
                        )}
                      >
                        {skill.usage === 'project' ? 'In projects' : 'Learning'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Legend */}
        <Reveal className="mt-6">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-secondary-text">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              In projects — used in deployed applications
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--surface-border-strong)]" aria-hidden="true" />
              Learning — explored through coursework and labs
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
