import React from 'react'
import styles from './ProgressBar.module.css'
import { ZONES } from '../../data/waypoints.js'

/**
 * ProgressBar — shows the player's journey completion.
 *
 * Props:
 *   progress: number  — 0 to 1
 */
export default function ProgressBar({ progress }) {
  const pct = Math.round(progress * 100)
  const zone = ZONES.find(z => progress >= z.start && progress < z.end) ?? ZONES[ZONES.length - 1]

  return (
    <div className={styles.container} data-testid="progress-bar">
      <div className={styles.label}>
        <span className={styles.zoneName}>{zone.label}</span>
        <span className={styles.pct}>{pct}%</span>
      </div>
      <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className={styles.fill}
          style={{ width: `${pct}%` }}
        />
        {/* Zone markers */}
        {ZONES.map(z => (
          <div
            key={z.id}
            className={styles.zoneMark}
            style={{ left: `${z.start * 100}%` }}
          />
        ))}
      </div>
      <div className={styles.hint}>
        Use <kbd>→</kbd> / <kbd>↑</kbd> to ride forward &nbsp;|&nbsp; <kbd>←</kbd> / <kbd>↓</kbd> to go back
      </div>
    </div>
  )
}
