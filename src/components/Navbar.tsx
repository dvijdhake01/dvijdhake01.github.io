import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useActiveSection } from '../hooks/useScroll';
import { socials } from '../data/portfolio';
import { navigateTo } from '../hooks/useHashRoute';

interface NavLink {
  label: string;
  /** Home section anchor id, or 'projects-page' for the GitHub page */
  target: string;
  kind: 'section' | 'page';
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', target: 'home', kind: 'section' },
  { label: 'About', target: 'about', kind: 'section' },
  { label: 'Journey', target: 'journey', kind: 'section' },
  { label: 'Projects', target: 'projects', kind: 'section' },
  { label: 'All Repos', target: '#/projects', kind: 'page' },
  { label: 'Achievements', target: 'achievements', kind: 'section' },
  { label: 'Contact', target: 'contact', kind: 'section' },
];

const SECTION_IDS = NAV_LINKS.filter((l) => l.kind === 'section').map((l) => l.target);

function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong font-heading text-[11px] font-bold tracking-tight text-primary-text"
    >
      DD
    </span>
  );
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape and return focus to the trigger
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const goToSection = (id: string) => {
    setOpen(false);
    // Home sections live under the home view; switch views first if needed
    const hash = window.location.hash.replace(/^#/, '');
    const isProjectsView = hash === '/projects' || hash.startsWith('/projects');
    if (isProjectsView) {
      navigateTo('home');
      // Wait for the view swap, then scroll
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goToPage = () => {
    setOpen(false);
    navigateTo('projects');
  };

  const linkClass = (isActive: boolean) =>
    `whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'text-accent underline underline-offset-4 decoration-2'
        : 'text-secondary-text hover:text-primary-text'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? 'border-line bg-surface/90 backdrop-blur' : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-5"
      >
        {/* Wordmark */}
        <button
          type="button"
          onClick={() => goToSection('home')}
          className="flex shrink-0 items-center gap-2.5 rounded-md text-left"
          aria-label="Dvij Dhake — home"
        >
          <LogoMark />
          <span className="hidden whitespace-nowrap font-heading text-[15px] font-semibold tracking-tight text-primary-text min-[420px]:inline">
            Dvij Dhake
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) =>
            link.kind === 'page' ? (
              <button
                key={link.label}
                type="button"
                onClick={goToPage}
                className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-secondary-text transition-colors hover:text-primary-text"
              >
                {link.label}
              </button>
            ) : (
              <button
                key={link.label}
                type="button"
                onClick={() => goToSection(link.target)}
                aria-current={active === link.target ? 'location' : undefined}
                className={linkClass(active === link.target)}
              >
                {link.label}
              </button>
            ),
          )}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-1">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-md p-2 text-secondary-text transition-colors hover:text-primary-text"
          >
            <Github className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-md p-2 text-secondary-text transition-colors hover:text-primary-text"
          >
            <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="rounded-md p-2 text-secondary-text transition-colors hover:text-primary-text"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
              </svg>
            )}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-primary-text lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-surface lg:hidden">
          <div className="mx-auto w-full max-w-4xl space-y-1 px-5 py-4">
            {NAV_LINKS.map((link) =>
              link.kind === 'page' ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={goToPage}
                  className="block w-full rounded-md px-3 py-2.5 text-left text-base font-medium text-secondary-text hover:text-primary-text"
                >
                  {link.label}
                </button>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goToSection(link.target)}
                  aria-current={active === link.target ? 'location' : undefined}
                  className={`block w-full rounded-md px-3 py-2.5 text-left text-base font-medium ${
                    active === link.target ? 'text-accent' : 'text-secondary-text hover:text-primary-text'
                  }`}
                >
                  {link.label}
                </button>
              ),
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
