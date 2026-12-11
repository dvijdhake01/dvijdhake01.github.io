import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Accent word rendered in the accent color at the end of the title */
  titleAccent?: string;
  intro?: string;
}

export function SectionHeading({ eyebrow, title, titleAccent, intro }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10">
      {eyebrow ? (
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-2">{eyebrow}</p>
      ) : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary-text sm:text-4xl">
        {title}
        {titleAccent ? <span className="text-accent"> {titleAccent}</span> : null}
      </h2>
      {intro ? <p className="mt-3 max-w-xl leading-relaxed text-secondary-text">{intro}</p> : null}
    </Reveal>
  );
}
