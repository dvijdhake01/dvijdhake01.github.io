import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { profile, socials } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contact" className="px-5 py-12">
      <div className="mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Contact</p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-primary-text">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-secondary-text">
            I&apos;m open to internship opportunities, hackathons and collaborations. The fastest way to reach
            me is LinkedIn — I read every message.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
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
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-primary-text transition-colors hover:border-[var(--accent)] hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.email}
              </a>
            ) : null}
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
          </div>
        </Reveal>

        <Reveal delay={0.18}>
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
        </Reveal>
      </div>
    </section>
  );
}
