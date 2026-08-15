export type SkillCategory = 'Embedded Systems' | 'Electronics' | 'VLSI / Digital' | 'Software';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  proficiency: number;
  gradient: string;
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  achievements: string[];
  technologies: string[];
  highlighted?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Achievement {
  icon: string;
  metric: string;
  description: string;
}
