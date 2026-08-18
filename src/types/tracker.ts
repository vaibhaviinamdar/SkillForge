export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'Tools';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ProjectStatus = 'Planned' | 'In Progress' | 'Completed';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  skillsUsed: string[];
  status: ProjectStatus;
  githubUrl: string;
  demoUrl: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  slug: string;
  university: string;
  degree: string;
  bio: string;
  avatarUrl?: string;
}
