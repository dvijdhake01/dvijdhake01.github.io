// Centralized project data

export type ProjectCategory = 'Full Stack' | 'Artificial Intelligence' | 'Data Structures' | 'Cloud';

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  type: string;
  description: string;
  features: string[];
  tech: string[];
  github: string;
  liveDemo?: string;
  backend?: string;
  hosting: string;
  status: string;
  isFeatured?: boolean;
  image?: string;
  isIllustration?: boolean;
  notes?: string[];
  /** One-line descriptor shown on the featured card (per brief). */
  tagline?: string;
  /** Distinct problem statement shown on the card. */
  problem?: string;
  /** Distinct solution statement shown on the card. */
  solution?: string;
  /** What the card image actually is, for honest labelling. */
  imageKind?: 'screenshot' | 'illustration' | 'placeholder';
  /** Probe order for real screenshots; listed first, they win over `image`. */
  screenshot?: string[];
}

export const projects: Project[] = [
  {
    id: 'cleanstreet',
    name: 'CleanStreet',
    category: 'Full Stack',
    type: 'Academic Community Engagement Team Project',
    tagline:
      'A full-stack civic waste reporting platform with photo uploads, GPS detection, interactive maps, complaint management and configurable municipal notifications.',
    description:
      'CleanStreet is a full-stack civic waste reporting platform developed to support waste management and cleanliness in Pune. The application allows citizens to report waste using photographs, GPS coordinates and interactive maps, with configurable municipal email notification functionality.',
    features: [
      'Photo-based waste reporting',
      'Automatic GPS location detection',
      'Interactive OpenStreetMap',
      'Complaint submission',
      'Complaint tracking',
      'Admin dashboard',
      'SQLite database',
      'Automated email notification support',
      'Demo and live operating modes',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite', 'Leaflet', 'OpenStreetMap'],
    github: 'https://github.com/dvijdhake01/CleanStreet',
    liveDemo: 'https://cleanstreet-z6t6.onrender.com/',
    hosting: 'Render',
    status: 'Deployed – Educational Demo',
    isFeatured: true,
    isIllustration: false,
    image: '/images/projects/cleanstreet.png',
    imageKind: 'screenshot',
    screenshot: ['/images/projects/cleanstreet.png', '/images/projects/cleanstreet.webp'],
    problem:
      'Waste dumps in crowded neighbourhoods are reported late, without photos or precise locations, so complaints are hard to verify and resolve.',
    solution:
      'A civic reporting app where citizens upload a photo with GPS on a map, track complaints end-to-end, and configurable municipal email alerts keep the responsible team informed.',
    notes: [
      'The public deployment is an educational demonstration.',
      'It uses temporary storage and is not intended for actual municipal complaint reporting.',
    ],
  },
  {
    id: 'music-playlist-manager',
    name: 'Music Playlist Manager',
    category: 'Data Structures',
    type: 'Academic Data Structures Mini Project',
    tagline:
      'An interactive educational application demonstrating doubly linked list operations, music playlist management and data structure visualization.',
    description:
      'An interactive educational web application demonstrating doubly linked list operations through a music playlist management simulator. The project combines theoretical data structure concepts with modern web visualization.',
    features: [
      'Add and remove songs',
      'Next and previous song navigation',
      'Simulated music playback',
      'Interactive doubly linked list visualization',
      'Node and pointer representation',
      'C programming documentation',
      'Algorithm explanations',
      'Time and space complexity analysis',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'C Programming Concepts', 'Doubly Linked List', 'Data Structures and Algorithms'],
    github: 'https://github.com/dvijdhake01/Music-Playlist-Manager',
    liveDemo: 'https://music-playlist-manager-eight.vercel.app/',
    hosting: 'Vercel',
    status: 'Deployed',
    isIllustration: false,
    image: '/images/projects/music-playlist.png',
    imageKind: 'screenshot',
    screenshot: ['/images/projects/music-playlist.png', '/images/projects/music-playlist.webp'],
    problem:
      'Doubly linked list operations are abstract in the classroom — pointer changes are hard to picture from theory alone.',
    solution:
      'A playlist simulator that visualises every node and pointer live as you add, remove and navigate songs, with playback simulation and complexity notes.',
    notes: ['Playback is simulated and does not provide actual music streaming.'],
  },
  {
    id: 'ai-language-tutor',
    name: 'AI Language Tutor',
    category: 'Artificial Intelligence',
    type: 'Full Stack Development Project',
    tagline:
      'A multilingual learning application featuring translation quizzes, adaptive learning, speech recognition and optional generative AI integration.',
    description:
      'A full-stack multilingual language-learning application combining interactive lessons, translation quizzes, adaptive difficulty, cloud speech services and optional generative AI.',
    features: [
      'English, Spanish, French and German language support',
      'Interactive lessons',
      'Translation quizzes',
      'Adaptive learning difficulty',
      'Levenshtein distance-based text similarity scoring',
      'Google Cloud Speech-to-Text integration',
      'Google Cloud Text-to-Speech integration',
      'Optional AI story generation',
      'Browser-based progress tracking',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'Express', 'Google Cloud Speech APIs', 'OpenAI API', 'Levenshtein Distance Algorithm'],
    github: 'https://github.com/dvijdhake01/AI-Language-Tutor',
    liveDemo: 'https://ai-language-tutor-sepia.vercel.app/',
    backend: 'https://ai-language-tutor-backend-xnx2.onrender.com/',
    hosting: 'Frontend: Vercel, Backend: Render',
    status: 'Deployed – Limited Demo',
    isIllustration: false,
    image: '/images/projects/ai-language-tutor.png',
    imageKind: 'screenshot',
    screenshot: ['/images/projects/ai-language-tutor.png', '/images/projects/ai-language-tutor.webp'],
    problem:
      'Most language apps stay at a fixed difficulty and rarely practise speaking, so learners plateau quickly.',
    solution:
      'Multilingual lessons across English, Spanish, French and German with adaptive quizzes, Levenshtein-scored answers, and optional speech plus AI features.',
    notes: [
      'Paid cloud speech and generative AI features are currently disabled and require additional secure API configuration.',
    ],
  },
  {
    id: 'developer-portfolio',
    name: 'Developer Portfolio',
    category: 'Full Stack',
    type: 'Personal Developer Website',
    tagline:
      'My personal developer website showcasing projects, technical skills, achievements and learning journey.',
    description:
      'My personal developer portfolio showcasing projects, technical skills, Google Cloud achievements and learning journey. Designed with a minimalist, professional aesthetic and built using React, TypeScript, Tailwind CSS and Vite.',
    features: [
      'Editorial, handcrafted creative layout',
      'Light and dark mode with persistent theme preference',
      'Vertical learning journey timeline',
      'Dynamic GitHub repositories page with search and language filters',
      'Google Cloud Arcade achievements and skill badges',
      'Responsive design for mobile, tablet and desktop',
      'Accessible keyboard navigation and reduced-motion support',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide React'],
    github: 'https://github.com/dvijdhake01/Developer-Portfolio',
    hosting: 'Vercel / GitHub Pages',
    status: 'Deployed',
    isIllustration: false,
    imageKind: 'placeholder',
    problem:
      'A coursework-heavy semester made it easy to lose track of what I had built, learned, and earned.',
    solution:
      'This editorial portfolio documenting projects, the cloud journey, achievements and live GitHub activity in one personal space.',
  },
];

export const projectFilters = ['All Projects', 'Full Stack', 'Artificial Intelligence', 'Data Structures', 'Cloud'] as const;
export type ProjectFilter = (typeof projectFilters)[number];
