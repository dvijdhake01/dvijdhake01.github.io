import { Mail, Linkedin, Github, FileDown, ArrowUpRight } from 'lucide-react';
import { profile, socials } from '../data/portfolio';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import { assetUrl } from '../utils/asset';
import { Reveal } from './Reveal';

export function Contact() {
  const resumeAvailable = useResumeAvailable();

  return (
    <section id="contact" className="px-5 py-16 lg:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <div className="card px-6 py-12 text-center sm:px-12 sm:py-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Contact</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-primary-text sm:text-4xl">
              Have something interesting in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-secondary-text">
              I&apos;m always open to learning, collaborating and building something meaningful.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                Connect on LinkedIn
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-primary-text transition-colors hover:border-[var(--accent)] hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-primary-text transition-colors hover:border-[var(--accent)] hover:text-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {profile.email}
                </a>
              ) : null}
              {resumeAvailable ? (
                <a
                  href={assetUrl('resume/Dvij-Dhake-Resume.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-primary-text transition-colors hover:border-[var(--accent)] hover:text-accent"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
              ) : null}
            </div>

            <p className="mt-6 text-xs text-muted-text">
              Google Cloud achievements: see the{' '}
              <a
                href={socials.googleSkills}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline-offset-2 hover:underline"
              >
                Google Skills profile
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
