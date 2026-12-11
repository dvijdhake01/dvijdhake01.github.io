// Centralized personal portfolio data

export const profile = {
  name: 'Dvij Dhake',
  /** Hero subtitle (per brief, verbatim) */
  subtitle: 'Computer Engineering Student | Full Stack · Cloud · AI',
  title: 'Computer Engineering Student | Full Stack · Cloud · AI',
  college: 'Trinity College of Engineering and Research, Pune',
  collegeShort: 'TCE&R',
  academicYear: 'Second Year',
  department: 'Computer Engineering',
  location: 'Pune, Maharashtra, India',
  /** Shown when a public email is configured; empty = hide email UI */
  email: '',
  interests: ['Full Stack Development', 'Cloud Computing', 'Artificial Intelligence', 'DevOps'],
  availability: 'Open to internships, hackathons and collaborations',
};

export const socials = {
  github: 'https://github.com/dvijdhake01',
  linkedin: 'https://www.linkedin.com/in/dvijdhake01',
  googleSkills: 'https://www.skills.google/public_profiles/d3f76464-624f-49cb-9af1-096fed7d2ba1',
};

/** Footer quote (per brief) */
export const motto = 'I have no PRIME. I will forever evolve into a better version of myself!';
export const tagline = 'Always Learning. Always Building. Always Evolving.';

export const heroDescription =
  'I enjoy building practical applications, exploring cloud infrastructure and transforming ideas into real-world digital experiences.';

/** Kept for compatibility; Hero now uses the static subtitle (no rotator). */
export const heroRoles = [
  'Computer Engineering Student',
  'Full Stack Developer',
  'Cloud Enthusiast',
  'AI Explorer',
  'Lifelong Learner',
];

export const stats = [
  { label: 'Deployed Projects', value: 3 },
  { label: 'Google Cloud Arcade Milestone', value: 3 },
  { label: 'Google Cloud Skill Badges', value: 8 },
  { label: 'Year of Study', value: 2 },
];

/** Personal, readable bio for "Life beyond code" — 3 short paragraphs, reduced from the earlier resume-style text. */
export const aboutBio = `Hi, I'm Dvij — a second-year Computer Engineering student at Trinity College of Engineering and Research, Pune. Most of my learning happens by building: small apps that solve real annoyances, classroom projects that slowly turn into something I'm proud of.

Lately that curiosity has pulled me toward the cloud. Through Google Cloud Arcade labs I've been exploring how applications are deployed, secured and scaled — Terraform, Kubernetes, Cloud Run and BigQuery — while sharpening my fundamentals in React, TypeScript, Node.js and data structures.

When I'm not writing code or in a lab, you'll usually find me planning the next trek, catching up with friends, or sketching the next idea I'd like to build. The photos and moments below are a small window into that side of life.`;

/** Quiet facts list shown in About (replaces the old emoji bento grid). */
export const aboutFacts = [
  { label: 'Education', value: 'Computer Engineering, Trinity College of Engineering and Research, Pune' },
  { label: 'Year', value: 'Second Year' },
  { label: 'Location', value: 'Pune, Maharashtra, India' },
  { label: 'Interests', value: 'Full Stack Development, Cloud Computing, Artificial Intelligence, DevOps' },
  { label: 'Availability', value: 'Internships, hackathons and collaborations' },
  { label: 'Currently', value: 'Strengthening fundamentals, cloud-native development and DevOps' },
];

/** @deprecated Retained for compatibility; About now renders aboutFacts. */
export const bentoItems = [
  { title: 'Education', description: 'Computer Engineering, Trinity College of Engineering and Research, Pune.', icon: '🎓', span: 'col-span-2' },
  { title: 'Location', description: 'Pune, Maharashtra, India', icon: '📍', span: '' },
  { title: 'Career Interests', description: 'Internships, hackathons, collaborative projects and developer communities.', icon: '🚀', span: '' },
  { title: 'Current Learning', description: 'Advanced Full Stack Development, cloud-native architecture and DevOps.', icon: '📚', span: '' },
  { title: 'Internship Availability', description: 'Open to internship opportunities and collaborative projects.', icon: '💼', span: '' },
  { title: 'Developer Mindset', description: 'Continuous learning, problem solving and relentless improvement.', icon: '🧠', span: '' },
];
