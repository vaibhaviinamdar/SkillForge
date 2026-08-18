import type { Project, Skill, StudentProfile } from '../types/tracker';

export const studentProfile: StudentProfile = {
  id: 'user-1',
  name: 'Vaibhavi Inamdar',
  slug: 'vaibhavi-inamdar',
  university: 'MIT-WPU University',
  degree: 'BCA  · Class of 2028',
  bio: 'Full-stack enthusiast building open-source tools and hackathon projects. Passionate about React, distributed systems, and developer experience.',
};

export const initialSkills: Skill[] = [
  { id: '1', name: 'React', category: 'Frontend', level: 'Intermediate' },
  { id: '2', name: 'TypeScript', category: 'Frontend', level: 'Intermediate' },
  { id: '3', name: 'Node.js', category: 'Backend', level: 'Beginner' },
  { id: '4', name: 'PostgreSQL', category: 'Database', level: 'Beginner' },
  { id: '5', name: 'Git', category: 'Tools', level: 'Advanced' },
  { id: '6', name: 'CSS', category: 'Frontend', level: 'Advanced' },
  { id: '7', name: 'Express', category: 'Backend', level: 'Intermediate' },
  { id: '8', name: 'Docker', category: 'Tools', level: 'Beginner' },
];

export const initialProjects: Project[] = [
  {
    id: '1',
    title: 'SkillForge Tracker',
    description:
      'A personal dashboard to track learning progress and portfolio projects. Built with React and TypeScript, featuring skill progression tracking and a LinkedIn-style project feed.',
    skillsUsed: ['1', '2', '5'],
    status: 'In Progress',
    githubUrl: 'https://github.com/example/skillforge',
    demoUrl: 'https://skillforge-demo.vercel.app',
  },
  {
    id: '2',
    title: 'Campus Events API',
    description:
      'REST API for managing university club events with authentication and role-based access. Supports event CRUD, RSVP workflows, and email notifications.',
    skillsUsed: ['3', '4', '7'],
    status: 'Planned',
    githubUrl: 'https://github.com/example/campus-events',
    demoUrl: '',
  },
  {
    id: '3',
    title: 'Weather Widget',
    description:
      'Responsive weather app with geolocation, 7-day forecasts, and dark mode support. Deployed on Netlify with CI/CD pipeline.',
    skillsUsed: ['1', '2', '6'],
    status: 'Completed',
    githubUrl: 'https://github.com/example/weather-widget',
    demoUrl: 'https://weather-widget-demo.netlify.app',
  },
];
