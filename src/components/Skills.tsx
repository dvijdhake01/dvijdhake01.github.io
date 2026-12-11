import { useState } from 'react';
import { skillCategories } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';
import { cn } from '../utils';

const ALL = 'all';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const filters = [ALL, ...skillCategories.map((c) => c.id)];

  const visibleCategories =
    activeCategory === ALL
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="px-5 py-12">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies I Work With"
          intro="Tools used in shipped projects, distinguished from technologies I am currently learning through labs and coursework."
        />

        {/* Category filter */}
        <Reveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {filters.map((id) => {
              const label = id === ALL ? 'All' : skillCategories.find((c) => c.id === id)?.title ?? id;
              const isActive = activeCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(id)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-line text-secondary-text hover:border-line-strong hover:text-primary-text',
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Categories */}
        <div className="mt-8 space-y-10">
          {visibleCategories.map((category, catIndex) => (
            <Reveal key={category.id} delay={catIndex * 0.05}>
              <h3 className="font-heading text-base font-semibold text-primary-text">
                {category.title}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="card card-hover flex items-center gap-3 px-4 py-3"
                  >
                    <TechIcon
                      name={skill.name}
                      className={cn(
                        'h-5 w-5 shrink-0',
                        skill.usage === 'project' ? 'text-primary-text' : 'text-muted-text',
                      )}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-primary-text">{skill.name}</p>
                      <p
                        className={cn(
                          'font-mono text-[10px] uppercase tracking-wider',
                          skill.usage === 'project' ? 'text-accent' : 'text-muted-text',
                        )}
                      >
                        {skill.usage === 'project' ? 'In projects' : 'Learning'}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Legend */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-text">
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
