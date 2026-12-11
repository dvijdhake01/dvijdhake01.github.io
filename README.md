# 👋 Dvij Dhake — Creative Developer Portfolio

### Developer. Learner. Builder.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-icons-black?style=for-the-badge&logo=lucide&logoColor=white)
[![GitHub Pages Deploy](https://github.com/dvijdhake01/dvijdhake01.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/dvijdhake01/dvijdhake01.github.io/actions/workflows/deploy.yml)
[![Live Website](https://img.shields.io/badge/Live_Website-dvijdhake01.github.io-00C853?style=for-the-badge&logo=githubpages&logoColor=white)](https://dvijdhake01.github.io/)

> A handcrafted, editorial-style personal portfolio for a Computer Engineering student — built with React, TypeScript and Vite, deployed automatically to GitHub Pages with GitHub Actions CI/CD.

---

## 📚 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Featured Projects](#-featured-projects)
- [Screenshots](#-screenshots)
- [Technology Stack](#️-technology-stack)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Customization](#️-customization)
- [GitHub API Integration](#-github-api-integration)
- [Recent Public Activity — Limitations](#-recent-public-activity--limitations)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Future Scope](#-future-scope)
- [Author](#-author)

---

## 📖 Overview

This repository contains the source code for [dvijdhake01.github.io](https://dvijdhake01.github.io/) — a premium, editorial-style developer portfolio for **Dvij Dhake**, a Second-Year Computer Engineering student at Trinity College of Engineering and Research, Pune.

The site presents projects as visual case studies, walks through an academic and cloud learning journey, collects a filterable technology toolbox, showcases verified Google Cloud Arcade achievements, and connects to live public GitHub data. It is designed to feel like a creative developer's personal space rather than a generic résumé template.

**Previous version:** the earlier minimalist portfolio remains preserved in the [Developer-Portfolio](https://github.com/dvijdhake01/Developer-Portfolio) repository and its Vercel deployment.

---

## ✨ Features

| Feature | Description |
| :--- | :--- |
| 🎨 Editorial hero | Asymmetric desktop / stacked mobile layout with personal greeting, signature headings and a framed profile photograph |
| 🧱 Featured work | Premium case-study cards for CleanStreet, Music Playlist Manager, AI Language Tutor and Developer Portfolio, with expandable detail modals |
| 🖼️ Real screenshots | Honest `Screenshot` / `Illustration` / `Preview` labelling; placeholders only where no genuine screenshot exists |
| 🗺️ Learning journey | Filterable timeline (Education, Projects, Cloud, Achievements) with smooth animated filtering |
| 🧰 Digital toolbox | Six grouped technology cards with official brand-coloured icons and an honest "In projects" vs "Learning" distinction |
| ⚙️ How I build | A compact three-step process — Understand, Build, Improve |
| 🏖️ Life beyond code | Personal storytelling section with a gallery slot that stays hidden until genuine photographs are supplied |
| ☁️ Google Cloud achievements | Featured Arcade Milestone 3 showcase with an 8 skill-badge grid (badges, not professional certifications) |
| 🐙 Live GitHub repositories | Dynamic All Repositories page (`#/projects`) with search, language filtering, sorting, featured-repo pinning, loading skeletons and gracefully cached fallbacks |
| 📊 Recent public activity | Self-rendered chart from the public GitHub Events API, honestly labelled as recent public activity — not a complete contribution calendar |
| 🌓 Theming | Warm off-white light mode (first-visit default) and deep charcoal dark mode, persisted to `localStorage` |
| ♿ Accessibility | Keyboard navigation, focus-visible states, skip-to-content link, reduced-motion support, semantic HTML |
| 🔍 SEO | Canonical URL, Open Graph / Twitter metadata, structured data, `sitemap.xml`, `robots.txt`, custom 404 fallback |
| 🚀 CI/CD deployment | GitHub Actions pipeline (typecheck → build → publish) deploying to GitHub Pages on every push to `main` |

---

## 🌟 Featured Projects

| Project | What it is | Live demo |
| :--- | :--- | :--- |
| 🌱 [CleanStreet](https://github.com/dvijdhake01/CleanStreet) | Full-stack civic waste reporting platform — photo uploads, GPS, interactive OpenStreetMap, complaint tracking, admin dashboard, SQLite, configurable municipal email notifications. **Labelled Educational Demo** (temporary storage; not for real municipal reporting). | [cleanstreet-z6t6.onrender.com](https://cleanstreet-z6t6.onrender.com/) |
| 🎵 [Music Playlist Manager](https://github.com/dvijdhake01/Music-Playlist-Manager) | Academic Data Structures mini-project visualising doubly linked list operations through a playlist simulator. Playback is simulated — no streaming. | [music-playlist-manager-eight.vercel.app](https://music-playlist-manager-eight.vercel.app/) |
| 🗣️ [AI Language Tutor](https://github.com/dvijdhake01/AI-Language-Tutor) | Multilingual learning app (English, Spanish, French, German) with adaptive quizzes and Levenshtein-scored answers. Paid cloud speech / generative-AI features are disabled pending secure API configuration. | [ai-language-tutor-sepia.vercel.app](https://ai-language-tutor-sepia.vercel.app/) |
| 👨‍💻 [Developer Portfolio](https://github.com/dvijdhake01/Developer-Portfolio) | This website — previous minimalist version, still preserved and deployed on Vercel. | [developer-portfolio-delta-gules.vercel.app](https://developer-portfolio-delta-gules.vercel.app/) |

---

## 🖼️ Screenshots

The three project PNGs below are the genuine application screenshots shipped in `public/images/projects/` and displayed on the portfolio's case-study cards.

| CleanStreet | Music Playlist Manager |
| :---: | :---: |
| ![CleanStreet application screenshot](public/images/projects/cleanstreet.png) | ![Music Playlist Manager application screenshot](public/images/projects/music-playlist.png) |

| AI Language Tutor |  |
| :---: | :---: |
| ![AI Language Tutor application screenshot](public/images/projects/ai-language-tutor.png) |  |

> The Developer Portfolio card uses a labelled placeholder preview, as no genuine screenshot asset is stored in the repository. The SVG files alongside the PNGs are the older illustrative artwork retained as fallbacks.

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| Framework | React 18.3 + TypeScript 5.6 |
| Build tool | Vite 5.4 |
| Styling | Tailwind CSS 3.4 (CSS-variable theming) |
| Animation | Framer Motion 11 |
| Icons | Lucide React; Simple Icons via `TechIcon` for technology logos |
| Typography | Bricolage Grotesque (headings) · Instrument Sans (body) · JetBrains Mono (technical details) |
| Routing | Hash routing (`#/projects`) — no server rewrites required |
| CI/CD | GitHub Actions (`actions/checkout`, `setup-node`, `configure-pages`, `upload-pages-artifact`, `deploy-pages`) |
| Data | Public GitHub REST API (unauthenticated, no token, no backend) |

---

## 🚀 Getting Started

### Prerequisites

- Git
- Node.js 20 LTS (recommended) and npm

### 1. Clone the repository

```bash
git clone https://github.com/dvijdhake01/dvijdhake01.github.io.git
cd dvijdhake01.github.io
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## 📜 Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | TypeScript type-check (`tsc --noEmit`) |
| `npm run typecheck` | Alias for `npm run lint` |
| `npm run build` | Production build — runs `tsc` then `vite build` into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 📁 Project Structure

```text
dvijdhake01.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages CI/CD pipeline
├── public/
│   ├── images/
│   │   ├── profile.webp        # Profile photograph (DD monogram fallback)
│   │   ├── gallery/            # Life-beyond-code photos (added over time)
│   │   └── projects/           # Real screenshots (.png) + illustration fallbacks (.svg)
│   ├── resume/
│   │   └── Dvij-Dhake-Resume.pdf
│   ├── favicon.svg
│   ├── og.svg                  # Open Graph image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # Navbar, Hero, Projects, Timeline, Skills,
│   │                           # HowIBuild, About, LifeBeyondCode, Achievements,
│   │                           # GitHubSnapshot, GitHubProjects, GitHubActivityChart,
│   │                           # ProjectModal, Contact, Footer, NotFound, Reveal, ...
│   ├── contexts/
│   │   └── ThemeContext.tsx    # Light/dark mode (saved preference; light by default)
│   ├── data/                   # portfolio.ts, projects.ts, skills.ts, achievements.ts,
│   │                           # timeline.ts, learning.ts, github.ts, gallery.ts
│   ├── hooks/                  # useGitHubRepos, useGitHubActivity, useResumeAvailable,
│   │                           # useHashRoute, useScroll, usePrefersReducedMotion
│   ├── utils/                  # assetUrl (base-path safe), cn
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css               # Design tokens for both themes
├── index.html                  # SEO / OG metadata, fonts, pre-paint theme script
├── package.json
├── package-lock.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts              # Base-path aware; emits dist/404.html fallback
└── README.md
```

---

## ⚙️ Customization

All content is centralised under `src/data/` — edit these files and the UI updates everywhere:

| File | Controls |
| :--- | :--- |
| `portfolio.ts` | Name, location, availability, motto, tagline, social links, bio and facts |
| `projects.ts` | Featured projects, problem/solution copy, screenshots, demo links, filters |
| `skills.ts` | Toolbox groups and the `project` / `learning` usage classification |
| `achievements.ts` | Arcade milestone, 8 skill badges and verification links |
| `timeline.ts` | Journey milestones, categories, verified dates and optional logos |
| `github.ts` | Pinned repositories, demo-URL overrides and offline fallback data |
| `gallery.ts` | "Life beyond code" photographs — add entries plus files in `public/images/gallery/`; the section stays hidden while empty |

**Assets**

- Profile photo → `public/images/profile.webp` (a monogram is shown if missing).
- Resume → `public/resume/Dvij-Dhake-Resume.pdf` (the Download CV button appears only when the file exists, via `useResumeAvailable`).
- Earned badge images / institution logos → add the genuine asset, then set `image` in `achievements.ts` or `logo` in `timeline.ts`; components probe the asset and fall back gracefully.

---

## 🐙 GitHub API Integration

The portfolio talks directly to the **public, unauthenticated** GitHub REST API — no token, no backend, no paid service:

- `useGitHubRepos` — user profile and all public repositories (Link-header pagination), with a 10-minute `sessionStorage` cache, stale-data fallback on rate limits, and a curated static fallback (`src/data/github.ts`).
- `useGitHubActivity` — recent public events (`GET /users/dvijdhake01/events/public`), cached the same way, rendered as a self-drawn bar chart by `GitHubActivityChart`.
- `GitHubSnapshot` — public repo count, total stars, followers and languages, shared from the same fetch path.

Forks are excluded from the repositories page; featured projects are pinned first. No credentials exist anywhere in the codebase.

## 📊 Recent Public Activity — Limitations

The activity chart visualises **recent public events only** (pushes, creates, stars and similar) as a **14-day bar chart** labelled "Last 14 days", built from the public Events API's recent public events (the feed itself retains roughly the last 90 days). It is **not** a complete contribution calendar, and private contributions never appear. The chart says so on the page and links to the official calendar:

- 📅 [Official contribution calendar](https://github.com/dvijdhake01?tab=overview)
- 🐙 [Portfolio activity page](https://dvijdhake01.github.io/#/projects)

> The previous third-party activity-graph embed returned HTTP 402 (service disabled) and has been fully removed in favour of this self-rendered visualisation.

---

## 🧪 Testing

```bash
npm run lint     # TypeScript type-check — must pass with zero errors
npm run build    # tsc + production Vite build → dist/
npm run preview  # Serve dist/ locally for a final check
```

Manual verification checklist:

- Desktop, tablet and mobile layouts with no horizontal overflow
- Light and dark modes (saved preference honoured; first visit defaults to light)
- Project links, live demos and resume download
- Live repository fetching, search, language filters and skeletons
- Keyboard navigation (Tab order, focus rings, modal Escape, mobile menu)
- `prefers-reduced-motion` disables animations

There is currently no automated test runner in this repository; `npm run lint` + `npm run build` are the CI gates.

---

## 🌐 Deployment

### GitHub Pages (primary)

Deployed automatically by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using official GitHub Actions:

1. Push to `main` (or trigger manually via **Actions → Deploy to GitHub Pages → Run workflow**).
2. The pipeline runs `npm ci` → typecheck → `npm run build` with `VITE_BASE_PATH=/` (root base for the user-site domain) → publishes `dist/` with `actions/deploy-pages`.
3. The workflow is restricted to the `dvijdhake01/dvijdhake01.github.io` repository (`if: github.repository == '…'`) and is a no-op anywhere else.

**One-time repo setting:** Settings → Pages → Build and deployment → Source: **GitHub Actions**.

The same build works unchanged on Vercel as well: hash routing needs no rewrites, and the built-in `dist/404.html` fallback (generated by a small Vite plugin in `vite.config.ts`) keeps deep links working on GitHub Pages while remaining harmless on Vercel. All asset URLs go through `assetUrl()`, so the build stays base-path compatible.

### Vercel (previous version / alternative)

The original minimalist portfolio continues to live in [Developer-Portfolio](https://github.com/dvijdhake01/Developer-Portfolio) on Vercel (`npm run build`, output `dist`, no environment variables). This repository's code can also be deployed there with the same settings if desired.

---

## 🔮 Future Scope

- Add genuine photographs to the "Life beyond code" gallery (`src/data/gallery.ts`)
- Drop in earned Google Cloud badge images and per-badge verification links
- Add verified dates and institution logos to the journey timeline
- Automated test suite for components and GitHub data hooks
- Blog / notes section for project write-ups
- Constant-friendly additions welcomed via issues and pull requests

---

## 👨‍💻 Author

**Dvij Dhake** — Computer Engineering Student, Trinity College of Engineering and Research, Pune

| | |
| :--- | :--- |
| 🌐 Portfolio | https://dvijdhake01.github.io/ |
| 🐙 GitHub | [@dvijdhake01](https://github.com/dvijdhake01) |
| 💼 LinkedIn | [linkedin.com/in/dvijdhake01](https://www.linkedin.com/in/dvijdhake01) |
| ☁️ Google Skills | [Public profile](https://www.skills.google/public_profiles/d3f76464-624f-49cb-9af1-096fed7d2ba1) |

## 🤝 Contributions

Suggestions and bug reports are welcome — open an issue or a pull request. Please never commit API credentials or private data.

## 📄 License

No explicit license file is currently included in this repository. Public visibility does not by itself grant permission to redistribute or reuse the code; please contact the repository owner for permission.

---

> *“I have no PRIME. I will forever evolve into a better version of myself!”*

**Always Learning. Always Building. Always Evolving.**
