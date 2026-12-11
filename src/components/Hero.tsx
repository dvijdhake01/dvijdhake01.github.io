import { Github, Linkedin, MapPin, FileDown, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile, socials } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import { assetUrl } from '../utils/asset';

const PROFILE_SRC = assetUrl('images/profile.webp');

/** Large editorial portrait with subtle float and DD-monogram fallback. */
function Portrait() {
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
      className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]"
    >
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface-card shadow-sm">
        {available ? (
          <img
            src={PROFILE_SRC}
            alt={`Portrait of ${profile.name}`}
            width={340}
            height={340}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-heading text-7xl font-bold tracking-tight text-accent" aria-hidden="true">
            DD
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function Hero() {
  const resumeAvailable = useResumeAvailable();

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="px-5 pb-12 pt-24 sm:pt-28 lg:pb-16 lg:pt-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Text column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-base font-medium text-primary-text"
            >
              👋 Hey, nice to meet you!
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-3 font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-primary-text sm:text-6xl lg:text-7xl"
            >
              I&apos;m Dvij Dhake.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-3 font-heading text-2xl font-medium tracking-tight text-accent sm:text-3xl"
            >
              Developer. Learner. Builder.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-secondary-text"
            >
              I&apos;m a Computer Engineering student who enjoys turning curiosity into code,
              exploring cloud infrastructure and building practical digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-primary-text"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-secondary-text" aria-hidden="true" />
                Pune, Maharashtra, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-2 w-2" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to internships and collaborations
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Explore My Work
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {resumeAvailable ? (
                <a
                  href={assetUrl('resume/Dvij-Dhake-Resume.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-primary-text transition-colors hover:border-[var(--accent)] hover:text-accent"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </a>
              ) : null}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="mt-6 flex items-center gap-5 text-sm"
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

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <Portrait />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
