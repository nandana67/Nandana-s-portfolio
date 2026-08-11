export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  tags: string[];
  createdAt?: string;
  tagline?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  stackGroups?: { label: string; items: string[] }[];
  workflow?: string[];
  contribution?: string;
  outcome?: string;
  galleryLabel?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'programming' | 'web' | 'aiml' | 'database' | 'tools' | 'soft';
  level: 'Familiar' | 'Intermediate' | 'Advanced';
  icon?: string;
  order?: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  technologies: string[];
  achievements?: string[];
  order?: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  cgpa?: string;
  description?: string;
  order?: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}
