// Learning journey timeline milestones

export type TimelineCategory = 'Education' | 'Projects' | 'Cloud' | 'Achievements';

export interface TimelineMilestone {
  title: string;
  period?: string;
  institution?: string;
  description: string;
  badge?: string;
  category: TimelineCategory;
  /**
   * Verified calendar date/duration, when known. Kept separate from `period`
   * (which is a phase label like "Second Year") so nothing is fabricated —
   * actual dates are only added when the owner confirms them.
   */
  date?: string;
  /** Genuine institution/programme logo asset (public/), probed before use. */
  logo?: string;
  logoAlt?: string;
}

export const timelineMilestones: TimelineMilestone[] = [
  {
    title: 'Computer Engineering',
    period: 'Second Year',
    institution: 'Trinity College of Engineering and Research, Pune',
    description:
      'Pursuing a Bachelor of Engineering in Computer Engineering. Building core foundations in programming, computer organization, operating systems and discrete mathematics.',
    category: 'Education',
  },
  {
    title: 'Programming Fundamentals & DSA',
    period: 'Core Foundations',
    description:
      'Learning C and C++, object-oriented principles and data structures and algorithms. Implemented doubly linked list operations and visualization in the Music Playlist Manager project.',
    category: 'Education',
  },
  {
    title: 'Academic Projects & Full Stack Web',
    period: 'Hands-on Building',
    description:
      'Developed CleanStreet (civic waste reporting platform with GPS, maps and complaint tracking) and an AI Language Tutor (adaptive lessons and speech recognition integration).',
    category: 'Projects',
  },
  {
    title: 'Google Cloud Arcade Milestone 3',
    period: 'Cloud Milestone',
    institution: 'Google Cloud Arcade Program',
    description:
      'Achieved the third milestone through hands-on cloud labs covering Terraform infrastructure as code, Kubernetes deployment, Cloud Run serverless computing, BigQuery data warehousing, IAM roles and cloud security fundamentals.',
    badge: 'Milestone 3',
    category: 'Cloud',
    logo: '/images/logos/google-cloud.svg',
    logoAlt: 'Google Cloud',
  },
  {
    title: 'Application Deployment & Real-World Hosting',
    period: 'Production Practice',
    description:
      'Deployed frontend and full-stack projects to Render and Vercel, integrating REST APIs, temporary databases and external cloud services with production-ready builds.',
    category: 'Projects',
  },
  {
    title: '8 Google Cloud Skill Badges',
    period: 'Hands-on Labs',
    institution: 'Google Cloud Arcade Program',
    description:
      'Earned eight skill badges covering Terraform, Kubernetes, Cloud Run, BigQuery, IAM, cloud security, secure software delivery and machine learning APIs on Google Cloud.',
    category: 'Achievements',
    logo: '/images/logos/google-cloud.svg',
    logoAlt: 'Google Cloud',
  },
  {
    title: 'Continuous Technical Development',
    period: 'Present',
    description:
      'Currently strengthening full-stack development, cloud-native architecture, container orchestration and DevOps pipelines. Actively seeking internship opportunities, hackathons and engineering collaborations.',
    category: 'Achievements',
  },
];
