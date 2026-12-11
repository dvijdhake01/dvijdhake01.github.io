import { useEffect, useMemo, useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { projects, projectFilters, type Project } from '../data/projects';
import { assetUrl } from '../utils/asset';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { ProjectModal } from './ProjectModal';
import { navigateTo } from '../hooks/useHashRoute';
import { cn } from '../utils';

function useProjectImage(project: Project) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const candidates = [
      assetUrl(`images/projects/${project.id}.webp`),
      project.image ? assetUrl(project.image.replace(/^\//, '')) : null,
    ].filter(Boolean) as string[];

    const probe = (index: number) => {
      if (cancelled) return;
      if (index >= candidates.length) {
        setSrc(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        if (!cancelled) setSrc(candidates[index]);
      };
      img.onerror = () => probe(index + 1);
      img.src = candidates[index];
    };
    probe(0);
    return () => {
      cancelled = true;
    };
  }, [project.id, project.image]);

  return src;
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  const imgSrc = useProjectImage(project);

  return (
    <article className="card card-hover group overflow-hidden">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block w-full text-left"
        aria-label={`View details for ${project.name}`}
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-surface-secondary">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={`${project.name} preview`}
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-heading text-2xl font-semibold text-muted-text">
              {project.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </div>
          )}
          {project.isIllustration && imgSrc ? (
            <span className="absolute bottom-2 left-2 rounded border border-line bg-surface-card/90 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-text">
              Illustration
            </span>
          ) : null}
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
              {project.category}
            </span>
            <span className="font-mono text-[11px] text-muted-text">
              {project.status.split(' – ')[0]}
            </span>
          </div>
          <h3 className="mt-1.5 font-heading text-lg font-semibold text-primary-text">
            {project.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-secondary-text">
            {project.tagline ?? project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-surface-secondary px-2 py-0.5 font-mono text-[10px] text-secondary-text"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="flex items-center gap-4 border-t border-line px-5 py-3.5">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary-text transition-colors hover:text-primary-text"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          GitHub
        </a>
        {project.liveDemo ? (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Live Demo
          </a>
        ) : null}
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="ml-auto text-sm text-muted-text transition-colors hover:text-primary-text"
        >
          Details →
        </button>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>('All Projects');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === 'All Projects' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="px-5 py-12">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects"
          intro="Full-stack applications, AI tools and data-structure visualisations — deployed and open source."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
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

        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <ProjectCard project={project} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-text">No projects in this category yet.</p>
        ) : null}

        <Reveal className="mt-10 text-center">
          <button
            type="button"
            onClick={() => navigateTo('projects')}
            className="text-sm font-medium text-accent transition-colors hover:text-[var(--accent-hover)]"
          >
            Browse all GitHub repositories →
          </button>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
