import React, { useState } from 'react'
import { quests } from '../../data/portfolio'
import styles from './Projects.module.css'

const DIFFICULTY_STYLES = {
  Epic:   { className: 'badge-epic',   icon: '💜' },
  Rare:   { className: 'badge-active', icon: '💙' },
  Common: { className: 'badge-done',   icon: '💛' },
}

function QuestCard({ quest }) {
  const [expanded, setExpanded] = useState(false)
  const diff = DIFFICULTY_STYLES[quest.difficulty] || DIFFICULTY_STYLES.Common

  return (
    <div
      className={`${styles.card} ${expanded ? styles.expanded : ''}`}
      data-testid={`quest-card-${quest.id}`}
    >
      {/* Header */}
      <div className={styles.cardHeader} onClick={() => setExpanded(e => !e)}>
        <div className={styles.questMeta}>
          <span className={styles.questIcon}>📜</span>
          <div>
            <h3 className={styles.questTitle}>{quest.title}</h3>
            <p className={styles.questSub}>{quest.subtitle}</p>
          </div>
        </div>
        <div className={styles.headerRight}>
          <span className={`badge ${diff.className}`}>
            {diff.icon} {quest.difficulty}
          </span>
          <span className={styles.chevron}>{expanded ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Body (expandable) */}
      {expanded && (
        <div className={styles.cardBody} data-testid={`quest-body-${quest.id}`}>
          {/* Lore */}
          <p className={styles.lore}>
            <em>"{quest.lore}"</em>
          </p>

          {/* Description */}
          <p className={styles.desc}>{quest.description}</p>

          {/* Tech stack */}
          <div className={styles.techRow} data-testid="tech-stack">
            {quest.tech.map(t => (
              <span key={t} className={styles.techBadge}>{t}</span>
            ))}
          </div>

          {/* XP reward + link */}
          <div className={styles.footer}>
            <span className={styles.xpReward}>
              <span className="pixel-text" style={{ fontSize: '0.5rem', color: 'var(--rpg-xp)' }}>
                +{quest.xpReward} XP
              </span>
            </span>
            {quest.github && (
              <a
                href={quest.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rpg-btn"
                data-testid={`quest-link-${quest.id}`}
              >
                ⚔️ View Code
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="section" data-testid="projects-section">
      <div className={styles.header}>
        <p
          className="pixel-text"
          style={{ color: 'var(--rpg-text-muted)', fontSize: '0.55rem', letterSpacing: '0.3em' }}
        >
          COMPLETED QUESTS
        </p>
        <h2 className="rpg-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>
          Quest Log
        </h2>
      </div>

      <div className={styles.list} data-testid="quest-list">
        {quests.map(quest => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
      </div>
    </section>
  )
}

export default Projects
