// Centralized skills data
// `usage: 'project'` = used in actual projects
// `usage: 'learning'` = currently learning / explored via labs

export type SkillUsage = 'project' | 'learning';

export interface Skill {
  name: string;
  usage: SkillUsage;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'C', usage: 'learning' },
      { name: 'C++', usage: 'learning' },
      { name: 'JavaScript', usage: 'project' },
      { name: 'TypeScript', usage: 'project' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'HTML', usage: 'project' },
      { name: 'CSS', usage: 'project' },
      { name: 'React', usage: 'project' },
      { name: 'Tailwind CSS', usage: 'project' },
      { name: 'Vite', usage: 'project' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'Node.js', usage: 'project' },
      { name: 'Express', usage: 'project' },
      { name: 'SQLite', usage: 'project' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: [
      { name: 'Google Cloud', usage: 'learning' },
      { name: 'Terraform', usage: 'learning' },
      { name: 'Kubernetes', usage: 'learning' },
      { name: 'Cloud Run', usage: 'learning' },
      { name: 'BigQuery', usage: 'learning' },
      { name: 'CI/CD', usage: 'learning' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Productivity',
    skills: [
      { name: 'Claude Code', usage: 'project' },
      { name: 'Google AI Studio', usage: 'learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    skills: [
      { name: 'Git', usage: 'project' },
      { name: 'GitHub', usage: 'project' },
      { name: 'VS Code', usage: 'project' },
      { name: 'Vercel', usage: 'project' },
      { name: 'Render', usage: 'project' },
    ],
  },
];
