import { useState } from 'react';
import { Modal } from './Modal';
import type { Project, ProjectStatus, Skill } from '../types/tracker';

interface ProjectFeedProps {
  projects: Project[];
  skills: Skill[];
  onAddProject: (project: Omit<Project, 'id'>) => void;
}

const PROJECT_STATUSES: ProjectStatus[] = [
  'Planned',
  'In Progress',
  'Completed',
];

export function ProjectFeed({ projects, skills, onAddProject }: ProjectFeedProps) {
  const [showModal, setShowModal] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formStatus, setFormStatus] = useState<ProjectStatus>('Planned');
  const [formGithub, setFormGithub] = useState('');
  const [formDemo, setFormDemo] = useState('');
  const [formSkills, setFormSkills] = useState<string[]>([]);

  const skillMap = Object.fromEntries(skills.map((s) => [s.id, s.name]));

  function resetForm() {
    setFormTitle('');
    setFormDescription('');
    setFormStatus('Planned');
    setFormGithub('');
    setFormDemo('');
    setFormSkills([]);
  }

  function closeModal() {
    setShowModal(false);
    resetForm();
  }

  function toggleSkill(skillId: string) {
    setFormSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId],
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = formTitle.trim();
    if (!trimmed) return;
    onAddProject({
      title: trimmed,
      description: formDescription.trim(),
      skillsUsed: formSkills,
      status: formStatus,
      githubUrl: formGithub.trim(),
      demoUrl: formDemo.trim(),
    });
    closeModal();
  }

  return (
    <section className="project-feed">
      <div className="section-header">
        <div>
          <h2>Project Showcase</h2>
          <p className="section-subtitle">
            {projects.length} project{projects.length !== 1 ? 's' : ''} in your portfolio
          </p>
        </div>
        <button
          type="button"
          className="btn-primary btn-sm"
          onClick={() => setShowModal(true)}
        >
          + Add New Project
        </button>
      </div>

      <div className="feed-list">
        {projects.length === 0 ? (
          <div className="empty-state glass-card">
            <p>No projects match your search.</p>
          </div>
        ) : (
          projects.map((project) => (
            <article key={project.id} className="feed-card glass-card">
              <header className="feed-card-header">
                <div className="feed-author">
                  <div className="feed-avatar-sm" aria-hidden="true">SF</div>
                  <div>
                    <span className="feed-author-name">Portfolio Project</span>
                    <span className="feed-meta">Shared to Skill Forge</span>
                  </div>
                </div>
                <span
                  className={`status-badge status-${project.status.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {project.status}
                </span>
              </header>

              <h3 className="feed-title">{project.title}</h3>
              <p className="feed-description">{project.description}</p>

              <div className="feed-tags">
                {project.skillsUsed.map((skillId) => (
                  <span key={skillId} className="skill-tag">
                    {skillMap[skillId] ?? 'Unknown'}
                  </span>
                ))}
              </div>

              <footer className="feed-actions">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline btn-sm"
                  >
                    View Code on GitHub
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-sm"
                  >
                    Live Demo
                  </a>
                )}
              </footer>
            </article>
          ))
        )}
      </div>

      {showModal && (
        <Modal title="Add New Project" onClose={closeModal}>
          <form className="form" onSubmit={handleSubmit}>
            <label className="form-label">
              Title
              <input
                type="text"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Project name"
                required
              />
            </label>
            <label className="form-label">
              Description
              <textarea
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="What did you build?"
                rows={3}
              />
            </label>
            <label className="form-label">
              Status
              <select
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as ProjectStatus)}
              >
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <fieldset className="form-fieldset">
              <legend className="form-label">Skills used</legend>
              <div className="skill-checkboxes">
                {skills.map((skill) => (
                  <label key={skill.id} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formSkills.includes(skill.id)}
                      onChange={() => toggleSkill(skill.id)}
                    />
                    {skill.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="form-label">
              GitHub URL
              <input
                type="url"
                value={formGithub}
                onChange={(e) => setFormGithub(e.target.value)}
                placeholder="https://github.com/..."
              />
            </label>
            <label className="form-label">
              Demo URL
              <input
                type="url"
                value={formDemo}
                onChange={(e) => setFormDemo(e.target.value)}
                placeholder="https://..."
              />
            </label>
            <div className="form-actions">
              <button type="button" className="btn-ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Add Project
              </button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
}
