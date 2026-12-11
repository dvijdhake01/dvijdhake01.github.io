import { Github } from 'lucide-react';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { socials } from '../data/portfolio';
import { Reveal } from './Reveal';

interface StatItem {
  label: string;
  value: string;
  caption: string;
}

/**
 * Compact GitHub snapshot woven under the Journey section on home.
 * Shares the same fetch/cache path as the projects page (single source).
 */
export function GitHubSnapshot() {
  const { user, visibleRepos, totalStars, languageCount, status } = useGitHubRepos();
  const loading = status === 'loading';

  const items: StatItem[] = [
    {
      label: 'Public repositories',
      value: loading ? '—' : String(user?.publicRepos ?? visibleRepos.length),
      caption: 'github.com/dvijdhake01',
    },
    {
      label: 'Total stars',
      value: loading ? '—' : String(totalStars),
      caption: 'Across public repositories',
    },
    {
      label: 'Followers',
      value: loading ? '—' : String(user?.followers ?? 0),
      caption: 'On GitHub',
    },
    {
      label: 'Languages',
      value: loading ? '—' : String(languageCount),
      caption: 'Across public repositories',
    },
  ];

  return (
    <section aria-label="GitHub snapshot" className="px-5 pb-12">
      <div className="mx-auto w-full max-w-4xl">
        <Reveal>
          <div className="card px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-primary-text">
                <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                Building in public
              </p>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-secondary-text transition-colors hover:text-primary-text"
              >
                @dvijdhake01 →
              </a>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {items.map((item) => (
                <div key={item.label}>
                  <dd className="font-heading text-2xl font-semibold text-primary-text">
                    {loading ? <span className="text-muted-text">—</span> : item.value}
                  </dd>
                  <dt className="mt-0.5 text-xs font-medium text-secondary-text">{item.label}</dt>
                  <p className="text-[11px] text-muted-text">{item.caption}</p>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
