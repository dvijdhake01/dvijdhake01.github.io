// GitHub static data and repository configuration

export interface RepoStat {
  id?: number;
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  url: string;
  homepage?: string | null;
  isFork?: boolean;
}

/** Repos to pin at the top of the Dynamic GitHub Projects page */
export const pinnedRepoNames: string[] = [
  'CleanStreet',
  'Music-Playlist-Manager',
  'AI-Language-Tutor',
  'Developer-Portfolio',
];

/** Curated live demo URLs keyed by repo name (lowercased) */
export const repoDemoOverrides: Record<string, string> = {
  cleanstreet: 'https://cleanstreet-z6t6.onrender.com/',
  'music-playlist-manager': 'https://music-playlist-manager-eight.vercel.app/',
  'ai-language-tutor': 'https://ai-language-tutor-sepia.vercel.app/',
  'developer-portfolio': 'https://dvijdhake01.github.io/',
};

export const githubStaticData = {
  username: 'dvijdhake01',
  profileLink: 'https://github.com/dvijdhake01',
  reposLink: 'https://github.com/dvijdhake01?tab=repositories',
  // Full official contribution calendar (the activity chart links here).
  contributionsLink: 'https://github.com/dvijdhake01?tab=overview',
  // NOTE: the third-party activity-graph embed was removed (upstream service
  // disabled). The projects page now self-renders recent public activity
  // from the public GitHub events API — see useGitHubActivity.
  fallbackRepos: [
    {
      name: 'CleanStreet',
      description:
        'A full-stack civic waste reporting platform with photo uploads, GPS detection, interactive maps and complaint management.',
      stars: 0,
      forks: 0,
      language: 'TypeScript',
      updatedAt: '2025-01-15T00:00:00Z',
      url: 'https://github.com/dvijdhake01/CleanStreet',
      homepage: 'https://cleanstreet-z6t6.onrender.com/',
      isFork: false,
    },
    {
      name: 'Music-Playlist-Manager',
      description:
        'An interactive educational application demonstrating doubly linked list operations and data structure visualization.',
      stars: 0,
      forks: 0,
      language: 'TypeScript',
      updatedAt: '2025-01-10T00:00:00Z',
      url: 'https://github.com/dvijdhake01/Music-Playlist-Manager',
      homepage: 'https://music-playlist-manager-eight.vercel.app/',
      isFork: false,
    },
    {
      name: 'AI-Language-Tutor',
      description:
        'A multilingual learning application featuring translation quizzes, adaptive difficulty and speech recognition.',
      stars: 0,
      forks: 0,
      language: 'JavaScript',
      updatedAt: '2025-01-05T00:00:00Z',
      url: 'https://github.com/dvijdhake01/AI-Language-Tutor',
      homepage: 'https://ai-language-tutor-sepia.vercel.app/',
      isFork: false,
    },
    {
      name: 'Developer-Portfolio',
      description:
        'My personal developer website showcasing projects, technical skills, achievements and learning journey.',
      stars: 0,
      forks: 0,
      language: 'TypeScript',
      updatedAt: '2025-02-01T00:00:00Z',
      url: 'https://github.com/dvijdhake01/Developer-Portfolio',
      homepage: 'https://dvijdhake01.github.io/',
      isFork: false,
    },
  ] as RepoStat[],
};

/** Common GitHub language dot colors */
export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  C: '#555555',
  'C++': '#f34b7d',
  Python: '#3572A5',
  Shell: '#89e051',
};
