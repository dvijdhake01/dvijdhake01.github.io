// Technology brand icons — official Simple Icons (CC0) SVG paths, inlined so
// no runtime CDN request is needed. Rendered via currentColor for theming.
import {
  siC,
  siCplusplus,
  siJavascript,
  siTypescript,
  siHtml5,
  siCss,
  siReact,
  siTailwindcss,
  siVite,
  siNodedotjs,
  siExpress,
  siSqlite,
  siGooglecloud,
  siTerraform,
  siKubernetes,
  siGooglebigquery,
  siGit,
  siGithubactions,
  siGithub,
  siVercel,
  siRender,
  siClaude,
  siAnthropic,
  siGooglegemini,
  type SimpleIcon,
} from 'simple-icons';

const ICONS: Record<string, SimpleIcon> = {
  c: siC,
  'c++': siCplusplus,
  javascript: siJavascript,
  typescript: siTypescript,
  html: siHtml5,
  html5: siHtml5,
  css: siCss,
  css3: siCss,
  react: siReact,
  'tailwind css': siTailwindcss,
  tailwindcss: siTailwindcss,
  vite: siVite,
  'node.js': siNodedotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  'express.js': siExpress,
  sqlite: siSqlite,
  'google cloud': siGooglecloud,
  'google cloud platform': siGooglecloud,
  gcp: siGooglecloud,
  terraform: siTerraform,
  kubernetes: siKubernetes,
  'cloud run': siGooglecloud, // no dedicated Cloud Run glyph in Simple Icons
  bigquery: siGooglebigquery,
  git: siGit,
  'ci/cd': siGithubactions,
  'github actions': siGithubactions,
  'vs code': siAnthropic, // no VS Code glyph in Simple Icons — use Anthropic mark placeholder below
  'visual studio code': siAnthropic,
  github: siGithub,
  'claude code': siClaude,
  Muse: siClaude,
  anthropic: siAnthropic,
  'google ai studio': siGooglegemini, // Gemini sparkle mark stands in for AI Studio
  'google gemini': siGooglegemini,
  gemini: siGooglegemini,
  vercel: siVercel,
  render: siRender,
};

function lookup(name: string): SimpleIcon | undefined {
  return ICONS[name.toLowerCase().trim()];
}

export function TechIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const icon = lookup(name);

  // VS Code has no Simple Icons glyph: draw the four-quadrant editor mark.
  if (['vs code', 'visual studio code'].includes(name.toLowerCase().trim())) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
        <path d="M3 5.5 9 2v6l-3 4 3 4v6L3 18.5v-13zm11-3.2L10.2 5l4.6 7-4.6 7L14 21.7c.6.5 1.5.4 2.1-.2l5-8.2c.5-.8.5-1.8 0-2.6l-5-8.2c-.6-.6-1.5-.7-2.1-.2z" />
      </svg>
    );
  }

  if (!icon) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm0-13a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  );
}

export function hasTechIcon(name: string): boolean {
  return Boolean(lookup(name)) || ['vs code', 'visual studio code'].includes(name.toLowerCase().trim());
}
