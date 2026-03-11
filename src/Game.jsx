import React, { useState, useCallback, useRef } from 'react'
import GameCanvas from './components/GameCanvas/GameCanvas.jsx'
import InfoPanel from './components/InfoPanel/InfoPanel.jsx'
import Controls from './components/Controls/Controls.jsx'
import ProgressBar from './components/ProgressBar/ProgressBar.jsx'
import styles from './Game.module.css'

/**
 * Game — top-level component that wires together canvas, HUD, and info panels.
 */
export default function Game() {
  const [progress, setProgress] = useState(0)
  const [activeWaypoint, setActiveWaypoint] = useState(null)

  // External keys from on-screen controls (for mobile)
  const externalKeysRef = useRef({ forward: false, backward: false })
  const [, forceRender] = useState(0)

  const handleForward = useCallback((isDown) => {
    externalKeysRef.current.forward = isDown
    // No re-render needed — GameCanvas reads from ref each frame
  }, [])

  const handleBackward = useCallback((isDown) => {
    externalKeysRef.current.backward = isDown
  }, [])

  const handleProgressChange = useCallback((p) => {
    setProgress(p)
  }, [])

  const handleWaypointReach = useCallback((id) => {
    setActiveWaypoint(id)
  }, [])

  const handleClosePanel = useCallback(() => {
    setActiveWaypoint(null)
  }, [])

  return (
    <div className={styles.game} data-testid="game-root">
      {/* Canvas layer */}
      <div className={styles.canvasWrapper}>
        <GameCanvas
          onProgressChange={handleProgressChange}
          onWaypointReach={handleWaypointReach}
          externalKeys={externalKeysRef.current}
        />
      </div>

      {/* HUD: progress bar */}
      <ProgressBar progress={progress} />

      {/* Info panel overlay */}
      <InfoPanel waypointId={activeWaypoint} onClose={handleClosePanel} />

      {/* Mobile controls */}
      <Controls onForward={handleForward} onBackward={handleBackward} />
    </div>
  )
}
