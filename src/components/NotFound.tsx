import { ArrowLeft } from 'lucide-react';
import { navigateTo } from '../hooks/useHashRoute';
import { Reveal } from './Reveal';

export function NotFound() {
  return (
    <section className="px-5 pb-24 pt-40">
      <div className="mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">404</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-primary-text">
            Page not found
          </h1>
          <p className="mx-auto mt-3 max-w-sm leading-relaxed text-secondary-text">
            The page you&apos;re looking for doesn&apos;t exist or may have moved.
          </p>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </button>
        </Reveal>
      </div>
    </section>
  );
}
