import React from 'react'
import styles from './Controls.module.css'

/**
 * Controls — on-screen touch/click buttons for mobile users.
 *
 * Props:
 *   onForward(isDown: boolean)   — pointer down/up for forward button
 *   onBackward(isDown: boolean)  — pointer down/up for backward button
 */
export default function Controls({ onForward, onBackward }) {
  function makeHandlers(cb) {
    return {
      onPointerDown: (e) => { e.preventDefault(); cb(true) },
      onPointerUp:   (e) => { e.preventDefault(); cb(false) },
      onPointerLeave:(e) => { e.preventDefault(); cb(false) },
      onTouchStart:  (e) => { e.preventDefault(); cb(true) },
      onTouchEnd:    (e) => { e.preventDefault(); cb(false) },
    }
  }

  return (
    <div className={styles.controls} data-testid="controls">
      <button
        className={`${styles.btn} ${styles.left}`}
        aria-label="Move backward"
        {...makeHandlers(onBackward)}
      >
        ◀
      </button>
      <button
        className={`${styles.btn} ${styles.right}`}
        aria-label="Move forward"
        {...makeHandlers(onForward)}
      >
        ▶
      </button>
    </div>
  )
}
