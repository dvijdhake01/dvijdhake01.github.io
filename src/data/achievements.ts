// Centralized achievements data

export interface AchievementBadge {
  name: string;
  category: string;
  /**
   * Earned badge image (public/), used only when a genuine asset exists.
   * When absent the showcase falls back to a clean text card — never fabricated.
   */
  image?: string;
  /** Per-badge verification link, when available (else the profile link below). */
  verificationUrl?: string;
}

export const arcadeMilestone = {
  title: 'Google Cloud Arcade Program',
  subtitle: 'Third Milestone Achieved',
  description:
    'Achieved the third milestone of the Google Cloud Arcade program through hands-on cloud learning.',
};

export const skillBadges: AchievementBadge[] = [
  { name: 'Build Infrastructure with Terraform on Google Cloud', category: 'Cloud Infrastructure' },
  { name: 'Deploy Kubernetes Applications on Google Cloud', category: 'Containers & Kubernetes' },
  { name: 'Develop Serverless Applications on Cloud Run', category: 'Serverless Computing' },
  { name: 'Build a Data Warehouse with BigQuery', category: 'Data Engineering' },
  { name: 'Configure Service Accounts and IAM Roles for Google Cloud', category: 'Cloud Security' },
  { name: 'Implement Cloud Security Fundamentals on Google Cloud', category: 'Cloud Security' },
  { name: 'Secure Software Delivery', category: 'DevOps' },
  { name: 'Use Machine Learning APIs on Google Cloud', category: 'Artificial Intelligence' },
];

export const googleSkillsLink =
  'https://www.skills.google/public_profiles/d3f76464-624f-49cb-9af1-096fed7d2ba1';
