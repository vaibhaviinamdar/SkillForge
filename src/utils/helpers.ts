import type { SkillCategory, SkillLevel } from '../types/tracker';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Frontend',
  'Backend',
  'Database',
  'Tools',
];

export const SKILL_LEVELS: SkillLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function levelToProgress(level: SkillLevel): number {
  switch (level) {
    case 'Beginner':
      return 33;
    case 'Intermediate':
      return 66;
    case 'Advanced':
      return 100;
  }
}

export function getNextLevel(level: SkillLevel): SkillLevel | null {
  if (level === 'Beginner') return 'Intermediate';
  if (level === 'Intermediate') return 'Advanced';
  return null;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function profileShareUrl(slug: string): string {
  return `https://skillforge.app/u/${slug}`;
}
