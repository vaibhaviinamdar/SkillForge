import { useCallback, useMemo, useState } from 'react';
import { ProfileBanner } from './components/ProfileBanner';
import { ProjectFeed } from './components/ProjectFeed';
import { SearchBar } from './components/SearchBar';
import { SkillTracker } from './components/SkillTracker';
import { Toast } from './components/Toast';
import {
  initialProjects,
  initialSkills,
  studentProfile,
} from './data/mockData';
import type { Project, Skill, SkillLevel } from './types/tracker';
import { profileShareUrl } from './utils/helpers';
import './App.css';

function App() {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const skillMap = useMemo(
    () => Object.fromEntries(skills.map((s) => [s.id, s.name])),
    [skills],
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(q);
      const descMatch = project.description.toLowerCase().includes(q);
      const stackMatch = project.skillsUsed.some((id) => {
        const name = skillMap[id]?.toLowerCase() ?? '';
        return name.includes(q);
      });
      return titleMatch || descMatch || stackMatch;
    });
  }, [projects, searchQuery, skillMap]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  function handleShareProfile() {
    const url = profileShareUrl(studentProfile.slug);
    navigator.clipboard.writeText(url).then(() => {
      showToast('Profile link copied to clipboard!');
    });
  }

  function handleUpdateSkill(id: string, level: SkillLevel) {
    setSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, level } : s)),
    );
  }

  function handleAddSkill(skill: Omit<Skill, 'id'>) {
    setSkills((prev) => [...prev, { ...skill, id: crypto.randomUUID() }]);
  }

  function handleAddProject(project: Omit<Project, 'id'>) {
    setProjects((prev) => [...prev, { ...project, id: crypto.randomUUID() }]);
  }

  return (
    <div className="app">
      <nav className="top-nav glass-card">
        <div className="nav-brand">
          <span className="brand-icon">⚒</span>
          <span className="brand-name">Skill Forge</span>
        </div>
        <span className="nav-tagline">Student Portfolio Network</span>
      </nav>

      <ProfileBanner
        profile={studentProfile}
        skillCount={skills.length}
        onShare={handleShareProfile}
      />

      <div className="layout">
        <aside className="sidebar">
          <SkillTracker
            skills={skills}
            onUpdateSkill={handleUpdateSkill}
            onAddSkill={handleAddSkill}
          />
        </aside>

        <main className="main-content">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <ProjectFeed
            projects={filteredProjects}
            skills={skills}
            onAddProject={handleAddProject}
          />
        </main>
      </div>

      {toastMessage && <Toast message={toastMessage} />}
    </div>
  );
}

export default App;
