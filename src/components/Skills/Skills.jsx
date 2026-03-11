import React, { useState } from 'react'
import { skills, skillCategories } from '../../data/portfolio'
import styles from './Skills.module.css'

const CATEGORY_COLORS = {
  backend:  'var(--cat-backend)',
  frontend: 'var(--cat-frontend)',
  database: 'var(--cat-database)',
  devops:   'var(--cat-devops)',
  ai:       'var(--cat-ai)',
}

function StarRating({ stars, max = 5, color }) {
  return (
    <span className={styles.stars} data-testid="star-rating">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} style={{ color: i < stars ? color : 'var(--rpg-border)' }}>
          {i < stars ? '★' : '☆'}
        </span>
      ))}
    </span>
  )
}

function SkillCard({ skill }) {
  const color = CATEGORY_COLORS[skill.category] || 'var(--rpg-accent)'
  const pct   = (skill.stars / 5) * 100

  return (
    <div className={styles.card} data-testid={`skill-card-${skill.name}`}>
      <div className={styles.cardHeader}>
        <span className={styles.skillIcon}>{skill.icon}</span>
        <span className={styles.skillName}>{skill.name}</span>
        <StarRating stars={skill.stars} color={color} />
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  )
}

function Skills() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? skills
      : skills.filter(s => s.category === activeCategory)

  return (
    <section id="skills" className="section" data-testid="skills-section">
      <div className={styles.header}>
        <p className="pixel-text" style={{ color: 'var(--rpg-text-muted)', fontSize: '0.55rem', letterSpacing: '0.3em' }}>
          CHARACTER ATTRIBUTES
        </p>
        <h2 className="rpg-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>
          Skill Tree
        </h2>
      </div>

      {/* Category filter tabs */}
      <div className={styles.tabs} data-testid="skill-tabs">
        {skillCategories.map(cat => (
          <button
            key={cat.id}
            className={`${styles.tab} ${activeCategory === cat.id ? styles.activeTab : ''}`}
            onClick={() => setActiveCategory(cat.id)}
            data-testid={`tab-${cat.id}`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Skills grid */}
      <div className={styles.grid} data-testid="skills-grid">
        {filtered.map(skill => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </section>
  )
}

export default Skills
