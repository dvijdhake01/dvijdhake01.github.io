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

/**
 * Official brand hexes (from Simple Icons data) used when `brandColor` is set.
 * Dark hexes (e.g. Vercel #000000) are flipped to near-white in dark mode via
 * the `.tech-icon` CSS rule so marks stay visible on charcoal surfaces.
 */
const BRAND_HEX: Record<string, string> = {
  c: '#A8B9CC',
  'c++': '#00599C',
  javascript: '#F7DF1E',
  typescript: '#3178C6',
  html: '#E34F26',
  html5: '#E34F26',
  css: '#663399',
  css3: '#1572B6',
  react: '#61DAFB',
  'tailwind css': '#06B6D4',
  tailwindcss: '#06B6D4',
  vite: '#646CFF',
  'node.js': '#5FA04E',
  nodejs: '#5FA04E',
  express: '#444444',
  sqlite: '#003B57',
  'google cloud': '#4285F4',
  'google cloud platform': '#4285F4',
  gcp: '#4285F4',
  terraform: '#844FBA',
  kubernetes: '#326CE5',
  'cloud run': '#4285F4',
  bigquery: '#669DF6',
  git: '#F05033',
  'ci/cd': '#2088FF',
  github: '#181717',
  'vs code': '#007ACC',
  'visual studio code': '#007ACC',
  'claude code': '#D97757',
  Muse: '#D97757',
  anthropic: '#D97757',
  'google ai studio': '#4285F4',
  'google gemini': '#8E75B2',
  gemini: '#8E75B2',
  vercel: '#000000',
  render: '#000000',
};

/** Brand hexes too dark for dark surfaces — rendered light instead in dark mode. */
const DARK_ON_DARK = new Set(['#000000', '#181717', '#003B57', '#444444']);

export function TechIcon({
  name,
  className = 'h-5 w-5',
  brandColor = false,
}: {
  name: string;
  className?: string;
  brandColor?: boolean;
}) {
  const icon = lookup(name);
  const key = name.toLowerCase().trim();
  const brandHex = brandColor ? BRAND_HEX[key] : undefined;

  // VS Code has no Simple Icons glyph: draw the four-quadrant editor mark.
  if (['vs code', 'visual studio code'].includes(key)) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill={brandHex ?? 'currentColor'}
        className={className}
        aria-hidden="true"
        focusable="false"
        style={
          brandHex && DARK_ON_DARK.has(brandHex)
            ? ({ '--tech-brand': brandHex } as React.CSSProperties)
            : undefined
        }
      >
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
    <svg
      viewBox="0 0 24 24"
      fill={brandHex ?? 'currentColor'}
      className={className}
      aria-hidden="true"
      focusable="false"
      style={
        brandHex && DARK_ON_DARK.has(brandHex)
          ? ({ '--tech-brand': brandHex } as React.CSSProperties)
          : undefined
      }
    >
      <path d={icon.path} />
    </svg>
  );
}

export function hasTechIcon(name: string): boolean {
  return Boolean(lookup(name)) || ['vs code', 'visual studio code'].includes(name.toLowerCase().trim());
}
