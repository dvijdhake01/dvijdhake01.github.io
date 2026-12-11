import { Reveal } from './Reveal';
import { aboutBio, aboutFacts } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="px-5 pt-12 pb-10">
      <div className="mx-auto w-full max-w-4xl">
        <SectionContent>
          <SectionHeading
            eyebrow="About"
            title="Beyond Code"
            intro={aboutBio}
          />
          <div className="mt-8 grid gap-5">
            {aboutFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1.5"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-text">
                  {fact.label}
                </span>
                <p className="text-sm leading-relaxed text-secondary-text">{fact.value}</p>
              </div>
            ))}
          </div>
        </SectionContent>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal className="mb-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-2">{eyebrow}</p>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary-text">{title}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-secondary-text">{intro}</p>
    </Reveal>
  );
}

function SectionContent({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
