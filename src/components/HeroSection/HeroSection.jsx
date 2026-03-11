import React, { useState, useEffect } from 'react'
import { hero } from '../../data/portfolio'
import styles from './HeroSection.module.css'

function StatBar({ label, value, max, color }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className={styles.statRow} data-testid={`stat-${label.toLowerCase()}`}>
      <span className={styles.statLabel}>{label}</span>
      <div className={styles.statTrack}>
        <div
          className={styles.statFill}
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className={styles.statValue}>{value}/{max}</span>
    </div>
  )
}

function TypeWriter({ text, speed = 60 }) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    let i = 0
    setDisplayed('')
    const id = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return <span data-testid="typewriter">{displayed}</span>
}

function HeroSection() {
  const xpPct = Math.round((hero.xp / hero.xpMax) * 100)

  return (
    <section id="hero" className={styles.hero} data-testid="hero-section">
      {/* Top parchment title */}
      <p className={`${styles.questBanner} pixel-text`}>
        ✦ WELCOME, ADVENTURER ✦
      </p>

      <div className={styles.card}>
        {/* Left: Avatar + class badge */}
        <div className={styles.avatarCol}>
          <div className={styles.avatarFrame} data-testid="avatar-frame">
            <span className={styles.avatarEmoji}>🧙</span>
          </div>
          <div className={styles.classTag}>
            <span className={`pixel-text ${styles.classLabel}`}>CLASS</span>
            <span className={styles.className}>{hero.class}</span>
          </div>
        </div>

        {/* Right: Character sheet */}
        <div className={styles.sheet}>
          <div className={styles.nameRow}>
            <h1 className={`${styles.heroName} rpg-title glow-gold`}>
              {hero.name}
            </h1>
            <span className={`${styles.lvlBadge} pixel-text`}>LVL {hero.level}</span>
          </div>

          <p className={styles.title}>{hero.title}</p>

          <div className={styles.stats}>
            <StatBar label="HP" value={hero.hp}  max={hero.hpMax} color="var(--rpg-hp)" />
            <StatBar label="MP" value={75}        max={100}        color="var(--rpg-mp)" />
          </div>

          {/* XP Bar */}
          <div className={styles.xpBlock} data-testid="xp-bar">
            <div className={styles.xpHeader}>
              <span className="pixel-text" style={{ color: 'var(--rpg-xp)', fontSize: '0.55rem' }}>
                EXPERIENCE
              </span>
              <span className="pixel-text" style={{ color: 'var(--rpg-xp)', fontSize: '0.55rem' }}>
                {xpPct}%
              </span>
            </div>
            <div className={styles.xpTrack}>
              <div className={styles.xpFill} style={{ width: `${xpPct}%` }} />
            </div>
            <span className={styles.xpNumbers}>{hero.xp} / {hero.xpMax} XP</span>
          </div>

          {/* Bio */}
          <p className={styles.bio}>
            <TypeWriter text={hero.bio} speed={30} />
          </p>

          {/* Current guild */}
          <div className={styles.guild} data-testid="guild-info">
            <span className={styles.guildIcon}>🏰</span>
            <div>
              <span className={`pixel-text ${styles.guildLabel}`}>ACTIVE GUILD</span>
              <span className={styles.guildName}>{hero.currentGuild}</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className={styles.ctas}>
            <a
              href={hero.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rpg-btn rpg-btn-gold"
              data-testid="github-link"
            >
              ⚔️ View Quests
            </a>
            <a href="#projects" className="rpg-btn">
              📜 Quest Log
            </a>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint} data-testid="scroll-hint">
        <span className="pixel-text">↓ CONTINUE QUEST ↓</span>
      </div>
    </section>
  )
}

export default HeroSection
