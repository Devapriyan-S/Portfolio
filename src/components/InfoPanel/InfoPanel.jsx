import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WAYPOINTS } from '../../data/waypoints.js'
import styles from './InfoPanel.module.css'

/**
 * InfoPanel — React overlay that slides in when the player reaches a waypoint.
 *
 * Props:
 *   waypointId: string | null   — id of the currently active waypoint
 *   onClose: () => void
 */
export default function InfoPanel({ waypointId, onClose }) {
  const wp = waypointId ? WAYPOINTS.find(w => w.id === waypointId) : null

  // Auto-close after 6 seconds (unless it's 'contact')
  useEffect(() => {
    if (!wp || wp.id === 'contact') return
    const t = setTimeout(onClose, 6000)
    return () => clearTimeout(t)
  }, [wp, onClose])

  if (!wp) return null

  return (
    <AnimatePresence>
      <motion.div
        key={wp.id}
        className={styles.panel}
        initial={{ x: '110%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '110%', opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        data-testid="info-panel"
        style={{ '--panel-color': wp.color }}
        role="dialog"
        aria-label={wp.title}
      >
        <div className={styles.header} style={{ borderColor: wp.color }}>
          <span className={styles.icon} aria-hidden="true">{wp.icon}</span>
          <div>
            <h2 className={styles.title}>{wp.title}</h2>
            <p className={styles.subtitle}>{wp.subtitle}</p>
          </div>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close info panel"
          >
            ×
          </button>
        </div>
        <ul className={styles.content}>
          {wp.content.map((line, i) => (
            <li key={i} className={styles.line}>{line}</li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  )
}
