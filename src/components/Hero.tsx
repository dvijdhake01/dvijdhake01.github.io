import { Github, Linkedin, MapPin, FileDown, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile, heroDescription, socials } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import { assetUrl } from '../utils/asset';

const PROFILE_SRC = assetUrl('images/profile.webp');

/** Small circular avatar with DD-monogram fallback + gentle float. */
function Avatar() {
  const reduced = usePrefersReducedMotion();
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setAvailable(true);
    img.onerror = () => setAvailable(false);
    img.src = PROFILE_SRC;
  }, []);

  return (
    <motion.div
      animate={reduced ? undefined : { y: [0, -6, 0] }}
      transition={reduced ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto h-28 w-28 sm:h-32 sm:w-32"
    >
      <div className="avatar-ring flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-surface-card">
        {available ? (
          <img
            src={PROFILE_SRC}
            alt={`Portrait of ${profile.name}`}
            width={128}
            height={128}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-heading text-4xl font-bold tracking-tight text-accent" aria-hidden="true">
            DD
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function Hero() {
  const resumeAvailable = useResumeAvailable();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="px-5 pb-12 pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Avatar />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 font-heading text-4xl font-semibold tracking-tight text-primary-text sm:text-5xl"
        >
          Hey, I&apos;m {profile.name}.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-4 font-mono text-sm text-secondary-text sm:text-base"
        >
          {profile.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="mx-auto mt-5 max-w-2xl leading-relaxed text-secondary-text"
        >
          {heroDescription}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-secondary-text"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-muted-text" aria-hidden="true" />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            View Projects
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
          {resumeAvailable ? (
            <a
              href={assetUrl('resume/Dvij-Dhake-Resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-primary-text transition-colors hover:border-[var(--accent)] hover:text-accent"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          ) : null}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 flex items-center justify-center gap-5 text-sm"
        >
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-secondary-text transition-colors hover:text-primary-text"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <span className="h-4 w-px bg-[var(--surface-border)]" aria-hidden="true" />
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-secondary-text transition-colors hover:text-primary-text"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
