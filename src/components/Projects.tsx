import { useEffect, useMemo, useState } from 'react';
import { Github, ExternalLink, MonitorSmartphone } from 'lucide-react';
import { projects, projectFilters, type Project } from '../data/projects';
import { assetUrl } from '../utils/asset';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { ProjectModal } from './ProjectModal';
import { navigateTo } from '../hooks/useHashRoute';
import { cn } from '../utils';

/** Project-specific tints used behind case-study screenshots (light / dark pairs). */
const PROJECT_BG: Record<string, { light: string; dark: string }> = {
  cleanstreet: { light: '#e8f5e9', dark: '#122118' },
  'music-playlist-manager': { light: '#ede9fe', dark: '#20182f' },
  'ai-language-tutor': { light: '#e0f2fe', dark: '#0e1e2b' },
  'developer-portfolio': { light: '#fff7ed', dark: '#241a10' },
};

function useProjectImage(project: Project) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const ordered = [
      ...(project.screenshot ?? []),
      project.image,
      assetUrl(`images/projects/${project.id}.webp`),
      assetUrl(`images/projects/${project.id}.png`),
    ].filter(Boolean) as string[];

    const candidates = [...new Set(ordered)].map((p) =>
      p.startsWith('http') || p.startsWith('/') ? assetUrl(p.replace(/^\//, '')) : p,
    );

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
  }, [project.id, project.image, project.screenshot]);

  return src;
}

function imageBadge(project: Project, src: string | null) {
  if (!src) return null;
  if (project.imageKind === 'screenshot') return 'Screenshot';
  if (project.imageKind === 'illustration' || project.isIllustration) return 'Illustration';
  if (project.imageKind === 'placeholder') return 'Preview';
  // No explicit kind: a probed real image is a screenshot unless flagged as illustration.
  return project.isIllustration ? 'Illustration' : 'Screenshot';
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  const imgSrc = useProjectImage(project);
  const isDemo = project.status.toLowerCase().includes('educational demo');
  const tone = PROJECT_BG[project.id] ?? { light: '#f5f2ec', dark: '#1a1918' };
  const badge = imageBadge(project, imgSrc);

  const problem = project.problem ?? project.description.split('.')[0] + '.';
  const solution = project.solution ?? project.tagline ?? project.description;

  return (
    <article className="card card-hover group flex h-full flex-col overflow-visible">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="flex w-full flex-1 flex-col text-left"
        aria-label={`View details for ${project.name}`}
      >
        <div
          className="project-shot relative aspect-[16/10] overflow-hidden rounded-t-xl"
          style={
            {
              '--project-bg-light': tone.light,
              '--project-bg-dark': tone.dark,
            } as React.CSSProperties
          }
        >
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={
                badge === 'Screenshot'
                  ? `${project.name} application screenshot`
                  : `${project.name} preview`
              }
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 font-heading text-4xl font-semibold text-secondary-text">
              <MonitorSmartphone className="h-8 w-8 text-muted-text" aria-hidden="true" />
              <span className="text-sm font-medium">{project.name}</span>
            </div>
          )}
          {isDemo ? (
            <span className="absolute left-3 top-3 rounded-full border border-line bg-surface-card/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-secondary-text">
              Educational Demo
            </span>
          ) : null}
          {badge ? (
            <span className="absolute bottom-2 left-2 rounded border border-line bg-surface-card/95 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-secondary-text">
              {badge}
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
              {project.category}
            </span>
            <span className="whitespace-nowrap font-mono text-[11px] text-muted-text">
              {project.type}
            </span>
          </div>
          <h3 className="mt-2 font-heading text-xl font-semibold leading-snug text-primary-text sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
            <span className="font-semibold text-primary-text">Problem:</span> {problem}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-secondary-text">
            <span className="font-semibold text-primary-text">Solution:</span> {solution}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 6).map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-surface-secondary px-2.5 py-1 font-mono text-[10px] text-secondary-text"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="mt-auto flex items-center gap-4 border-t border-line px-5 py-4 sm:px-6">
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
          className="ml-auto whitespace-nowrap text-sm font-medium text-primary-text transition-colors hover:text-accent"
        >
          View Case Study →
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
    <section id="work" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Featured Work"
          title="Things I've built."
          intro="Turning ideas into practical digital experiences."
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

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.06} className="h-full">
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
