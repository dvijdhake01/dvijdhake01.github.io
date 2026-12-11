import { Search, Hammer, RefreshCcw, type LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Identify the problem and understand what needs to be solved.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Build',
    description: 'Transform ideas into practical applications using suitable technologies.',
    icon: Hammer,
  },
  {
    number: '03',
    title: 'Improve',
    description: 'Test, learn, iterate and continuously improve the solution.',
    icon: RefreshCcw,
  },
];

export function HowIBuild() {
  return (
    <section aria-label="How I build" className="px-5 py-12 lg:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Process"
          title="How I build."
          intro="A simple loop I return to for every project — from coursework to cloud labs."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={i * 0.06} className="h-full">
                <div className="card card-hover h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-medium tracking-widest text-accent">
                      {step.number}
                    </span>
                    <Icon className="h-5 w-5 text-muted-text" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-primary-text">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
