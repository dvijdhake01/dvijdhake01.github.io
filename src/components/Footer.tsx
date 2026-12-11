import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { motto, tagline, profile, socials } from '../data/portfolio';
import { navigateTo } from '../hooks/useHashRoute';

const FOOTER_LINKS = [
  { label: 'Home', section: 'home' },
  { label: 'About', section: 'about' },
  { label: 'Journey', section: 'journey' },
  { label: 'Projects', section: 'projects' },
  { label: 'Achievements', section: 'achievements' },
  { label: 'Contact', section: 'contact' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  const goToSection = (id: string) => {
    const hash = window.location.hash.replace(/^#/, '');
    const onProjectsView = hash.startsWith('/');
    if (onProjectsView) {
      navigateTo('home');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-line px-5 py-12">
      <div className="mx-auto w-full max-w-4xl text-center">
        <blockquote className="mx-auto max-w-md">
          <p className="font-heading text-base font-medium leading-relaxed text-primary-text">
            &ldquo;{motto}&rdquo;
          </p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-text">
            {tagline}
          </p>
        </blockquote>

        <nav aria-label="Footer" className="mt-10">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-secondary-text">
            {FOOTER_LINKS.map((link) => (
              <li key={link.section}>
                <button
                  type="button"
                  onClick={() => goToSection(link.section)}
                  className="transition-colors hover:text-primary-text"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => navigateTo('projects')}
                className="transition-colors hover:text-primary-text"
              >
                All Repositories
              </button>
            </li>
          </ul>
        </nav>

        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-full border border-line p-2 text-secondary-text transition-colors hover:border-line-strong hover:text-primary-text"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-full border border-line p-2 text-secondary-text transition-colors hover:border-line-strong hover:text-primary-text"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="rounded-full border border-line p-2 text-secondary-text transition-colors hover:border-line-strong hover:text-primary-text"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-8 text-xs text-muted-text">
          © {year} {profile.name} · {profile.collegeShort}
        </p>
      </div>
    </footer>
  );
}
