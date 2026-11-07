export interface MicroserviceNode {
  id: string;
  name: string;
  role: string;
  database: string;
  tech: string[];
  communication: string[];
  port?: string;
  description: string;
  keyFeatures: string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  role: string;
  description: string;
  architectureType: string;
  coreTech: string[];
  infrastructure: string[];
  patterns: string[];
  highlights: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  services?: MicroserviceNode[];
}

export interface SkillItem {
  name: string;
  levelAnnotation: string;
  context: string;
  isCore?: boolean;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
  architecturalRole: string;
}

export interface EngineeringStep {
  step: string;
  title: string;
  phase: string;
  summary: string;
  deliverables: string[];
  mindset: string;
}

export interface FAQItem {
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  category: 'Profile' | 'Architecture' | 'Projects' | 'Stack';
}

export interface SocialLink {
  label: string;
  url: string;
  username: string;
  iconName: string;
}
