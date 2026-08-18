import { useState } from 'react';
import { Modal } from './Modal';
import type { Skill, SkillCategory, SkillLevel } from '../types/tracker';
import {
  SKILL_CATEGORIES,
  SKILL_LEVELS,
  getNextLevel,
  levelToProgress,
} from '../utils/helpers';

interface SkillTrackerProps {
  skills: Skill[];
  onUpdateSkill: (id: string, level: SkillLevel) => void;
  onAddSkill: (skill: Omit<Skill, 'id'>) => void;
}

export function SkillTracker({
  skills,
  onUpdateSkill,
  onAddSkill,
}: SkillTrackerProps) {
  const [modalMode, setModalMode] = useState<'add' | 'update' | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<SkillCategory>('Frontend');
  const [formLevel, setFormLevel] = useState<SkillLevel>('Beginner');

  const grouped = SKILL_CATEGORIES.map((category) => ({
    category,
    skills: skills.filter((s) => s.category === category),
  })).filter((g) => g.skills.length > 0);

  function openAddModal() {
    setFormName('');
    setFormCategory('Frontend');
    setFormLevel('Beginner');
    setEditingSkill(null);
    setModalMode('add');
  }

  function openUpdateModal(skill: Skill) {
    setEditingSkill(skill);
    setFormName(skill.name);
    setFormCategory(skill.category);
    setFormLevel(skill.level);
    setModalMode('update');
  }

  function closeModal() {
    setModalMode(null);
    setEditingSkill(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (modalMode === 'add') {
      const trimmed = formName.trim();
      if (!trimmed) return;
      onAddSkill({ name: trimmed, category: formCategory, level: formLevel });
    } else if (modalMode === 'update' && editingSkill) {
      onUpdateSkill(editingSkill.id, formLevel);
    }
    closeModal();
  }

  function handleQuickLevelUp(skill: Skill) {
    const next = getNextLevel(skill.level);
    if (next) onUpdateSkill(skill.id, next);
  }

  return (
    <section className="skill-tracker glass-card">
      <div className="section-header">
        <div>
          <h2>Skill Progression</h2>
          <p className="section-subtitle">Track proficiency across domains</p>
        </div>
        <button type="button" className="btn-primary btn-sm" onClick={openAddModal}>
          + Add Skill
        </button>
      </div>

      <div className="skill-groups">
        {grouped.map(({ category, skills: categorySkills }) => (
          <div key={category} className="skill-group">
            <h3 className="skill-group-title">{category}</h3>
            <ul className="skill-cards">
              {categorySkills.map((skill) => {
                const progress = levelToProgress(skill.level);
                const nextLevel = getNextLevel(skill.level);
                return (
                  <li key={skill.id} className="skill-card">
                    <div className="skill-card-top">
                      <span className="skill-card-name">{skill.name}</span>
                      <span className={`level-badge level-${skill.level.toLowerCase()}`}>
                        {skill.level}
                      </span>
                    </div>
                    <div className="progress-bar" aria-label={`${skill.name} progress: ${progress}%`}>
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="progress-label">{progress}% proficiency</span>
                    <div className="skill-card-actions">
                      {nextLevel && (
                        <button
                          type="button"
                          className="btn-ghost btn-sm"
                          onClick={() => handleQuickLevelUp(skill)}
                        >
                          Level Up → {nextLevel}
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => openUpdateModal(skill)}
                      >
                        Update Skill
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {modalMode && (
        <Modal
          title={modalMode === 'add' ? 'Add New Skill' : 'Update Skill'}
          onClose={closeModal}
        >
          <form className="form" onSubmit={handleSubmit}>
            <label className="form-label">
              Skill name
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                disabled={modalMode === 'update'}
                placeholder="e.g. GraphQL"
                required
              />
            </label>
            <label className="form-label">
              Category
              <select
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value as SkillCategory)}
                disabled={modalMode === 'update'}
              >
                {SKILL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-label">
              Proficiency level
              <select
                value={formLevel}
                onChange={(e) => setFormLevel(e.target.value as SkillLevel)}
              >
                {SKILL_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level} ({levelToProgress(level)}%)
                  </option>
                ))}
              </select>
            </label>
            <div className="form-actions">
              <button type="button" className="btn-ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {modalMode === 'add' ? 'Add Skill' : 'Save Changes'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
}
