import React from 'react'
import { journey } from '../../data/portfolio'
import styles from './Experience.module.css'

function JourneyCard({ item, index }) {
  return (
    <div
      className={styles.card}
      data-testid={`journey-card-${item.id}`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Timeline dot */}
      <div className={styles.dot} data-testid="timeline-dot">
        <span>{item.icon}</span>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.topRow}>
          <h3 className={styles.title}>{item.title}</h3>
          <span
            className={`badge ${item.type === 'work' ? 'badge-active' : 'badge-done'}`}
            data-testid={`badge-${item.id}`}
          >
            {item.badge}
          </span>
        </div>
        <p className={styles.org}>{item.organization}</p>
        <p className={`${styles.duration} pixel-text`}>{item.duration}</p>
        <p className={styles.desc}>{item.description}</p>
      </div>
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="section" data-testid="experience-section">
      <div className={styles.header}>
        <p
          className="pixel-text"
          style={{ color: 'var(--rpg-text-muted)', fontSize: '0.55rem', letterSpacing: '0.3em' }}
        >
          THE ADVENTURE LOG
        </p>
        <h2 className="rpg-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>
          Journey
        </h2>
      </div>

      <div className={styles.timeline} data-testid="timeline">
        {journey.map((item, i) => (
          <JourneyCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}

export default Experience
