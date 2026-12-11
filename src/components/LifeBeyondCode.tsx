import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/gallery';
import { assetUrl } from '../utils/asset';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { cn } from '../utils';

/**
 * Personal visual storytelling gallery.
 * Hidden entirely when no genuine photographs have been added yet
 * (see src/data/gallery.ts and public/images/gallery/).
 */
export function LifeBeyondCode() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setActiveIndex((cur) =>
        cur === null ? cur : (cur + dir + galleryImages.length) % galleryImages.length,
      );
    },
    [],
  );

  // Lightbox: focus management, Escape/arrows, body scroll lock
  useEffect(() => {
    if (activeIndex === null) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight') {
        step(1);
      } else if (e.key === 'ArrowLeft') {
        step(-1);
      }
    };

    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [activeIndex, close, step]);

  if (galleryImages.length === 0) return null;

  const active = activeIndex !== null ? galleryImages[activeIndex] : null;

  return (
    <section id="gallery" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Life Beyond Code"
          title="Life beyond code."
          intro="A little glimpse into the people, places and experiences shaping my journey."
        />

        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {galleryImages.map((image, i) => (
            <Reveal key={image.src} delay={(i % 6) * 0.04}>
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className="group block w-full overflow-hidden rounded-xl border border-line text-left"
                aria-label={`Enlarge photo: ${image.alt}`}
              >
                <img
                  src={assetUrl(`images/gallery/${image.src}`)}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {image.caption ? (
                  <span className="block bg-surface-card px-3.5 py-2.5 font-mono text-[11px] text-secondary-text">
                    {image.caption}
                  </span>
                ) : null}
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            key={`lb-${activeIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
            onClick={close}
            role="presentation"
          >
            <motion.figure
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface-card"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={active.alt}
            >
              <div className="relative">
                <img
                  src={assetUrl(`images/gallery/${active.src}`)}
                  alt={active.alt}
                  className="max-h-[74vh] w-full object-contain bg-surface-secondary"
                />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close photo viewer"
                  className="absolute right-3 top-3 rounded-full border border-line bg-surface-card/95 p-2 text-secondary-text transition-colors hover:text-primary-text"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                {galleryImages.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-surface-card/95 p-2 text-secondary-text transition-colors hover:text-primary-text"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-surface-card/95 p-2 text-secondary-text transition-colors hover:text-primary-text"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : null}
              </div>
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
                <span className="text-sm text-secondary-text">{active.caption ?? active.alt}</span>
                <span
                  className={cn('font-mono text-[11px] uppercase tracking-wider text-muted-text')}
                >
                  {active.category}
                  {activeIndex !== null && galleryImages.length > 1
                    ? ` · ${activeIndex + 1} / ${galleryImages.length}`
                    : ''}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
