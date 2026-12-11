import { Reveal } from './Reveal';
import { aboutBio } from '../data/portfolio';
import { galleryImages } from '../data/gallery';

/**
 * "Life beyond code" — personal storytelling.
 * The photo gallery slot stays hidden until genuine photographs are supplied
 * (see src/data/gallery.ts + public/images/gallery/). Copy is deliberately
 * personal and contains no invented details.
 */
export function About() {
  const paragraphs = aboutBio.split(/\n\s*\n/).filter(Boolean);

  return (
    <section id="about" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-8">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">About</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary-text sm:text-4xl">
            Life beyond code.
          </h2>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-secondary-text">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="card border-dashed p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                Photo gallery
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-primary-text">
                Moments, not screenshots.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                A space reserved for genuine photographs from college life, treks, hackathons,
                technical events and good company. It appears here only once real photos are added —
                no stock or borrowed images.
              </p>
              {galleryImages.length > 0 ? (
                <p className="mt-3 text-xs font-medium text-accent">
                  {galleryImages.length} photo{galleryImages.length === 1 ? '' : 's'} curated below.
                </p>
              ) : (
                <p className="mt-3 text-xs text-muted-text">
                  Gallery coming soon — photos will be added here as they&apos;re captured.
                </p>
              )}
            </div>
          </Reveal>
        </div>

        {/*
          Future <LifeBeyondCode /> gallery mounts here.
          It renders only when src/data/gallery.ts contains entries.
        */}
      </div>
    </section>
  );
}
