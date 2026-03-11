import React, { useRef, useEffect, useCallback } from 'react'
import { useGameLoop } from '../../hooks/useGameLoop.js'
import { useKeyboard } from '../../hooks/useKeyboard.js'
import {
  drawCycle,
  drawScooter,
  drawMotorbike,
  drawRider,
  vehicleForProgress,
  scaleForProgress,
} from '../Character/Character.js'
import {
  drawSky,
  drawGround,
  drawRoad,
  drawBackground,
  drawWaypointMarker,
  WORLD_WIDTH,
  GROUND_Y_FRAC,
} from '../Scene/Scene.js'
import { WAYPOINTS, SKILL_BADGES } from '../../data/waypoints.js'

const SPEED = 320          // world px / second
const WAYPOINT_TRIGGER = 0.018  // trigger when within 1.8% of waypoint

/**
 * GameCanvas — manages the canvas, animation loop and physics.
 *
 * Props:
 *   onProgressChange(progress: number)    — called when world position changes
 *   onWaypointReach(waypointId: string)   — called when a new waypoint is entered
 *   externalKeys                           — optional { forward, backward } override (mobile)
 */
export default function GameCanvas({ onProgressChange, onWaypointReach, externalKeys }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({
    worldX: 0,            // character world position (px)
    cameraX: 0,           // left edge of viewport
    wheelAngle: 0,
    bobTime: 0,
    visitedWaypoints: new Set(),
  })

  const { getKeys } = useKeyboard()

  // Resize canvas to fill window
  useEffect(() => {
    function resize() {
      const canvas = canvasRef.current
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const tick = useCallback((delta) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = canvas.width
    const H = canvas.height
    const state = stateRef.current

    // Input
    const kb = getKeys()
    const forward = kb.forward || (externalKeys?.forward ?? false)
    const backward = kb.backward || (externalKeys?.backward ?? false)

    // Movement
    if (forward) {
      state.worldX = Math.min(state.worldX + SPEED * delta, WORLD_WIDTH - 1)
      state.wheelAngle += delta * 8
      state.bobTime += delta * 12
    } else if (backward) {
      state.worldX = Math.max(state.worldX - SPEED * delta, 0)
      state.wheelAngle -= delta * 8
      state.bobTime += delta * 12
    }

    // Camera follows character (character displayed at ~40% from left)
    const targetCamX = state.worldX - W * 0.4
    state.cameraX = Math.max(0, Math.min(targetCamX, WORLD_WIDTH - W))

    const progress = state.worldX / WORLD_WIDTH

    // Notify parent
    onProgressChange?.(progress)

    // Check waypoints
    WAYPOINTS.forEach(wp => {
      const dist = Math.abs(progress - wp.position)
      if (dist < WAYPOINT_TRIGGER && !state.visitedWaypoints.has(wp.id)) {
        state.visitedWaypoints.add(wp.id)
        onWaypointReach?.(wp.id)
      }
    })

    // ── Draw ──────────────────────────────────────────────────────────

    // Sky
    drawSky(ctx, W, H, progress)

    // Background scenery
    drawBackground(ctx, W, H, state.cameraX, progress)

    // Ground
    drawGround(ctx, W, H, progress)
    drawRoad(ctx, W, H, state.cameraX)

    // Waypoint markers
    WAYPOINTS.forEach(wp => {
      const wX = wp.position * WORLD_WIDTH
      const screenX = wX - state.cameraX
      if (screenX > -60 && screenX < W + 60) {
        drawWaypointMarker(ctx, wX, H, state.cameraX, wp.color, wp.icon)
      }
    })

    // Skill badges in the skills zone
    if (progress >= 0.79 && progress <= 0.93) {
      _drawSkillBadges(ctx, W, H, state.cameraX, state.bobTime)
    }

    // Character + vehicle
    const charScreenX = state.worldX - state.cameraX
    const gy = H * GROUND_Y_FRAC
    const vehicle = vehicleForProgress(progress)
    const charScale = scaleForProgress(progress)
    const bob = Math.sin(state.bobTime) * 2

    // Draw vehicle
    if (vehicle === 'cycle') {
      drawCycle(ctx, charScreenX, gy, charScale, state.wheelAngle)
    } else if (vehicle === 'scooter') {
      drawScooter(ctx, charScreenX, gy, charScale, state.wheelAngle)
    } else {
      drawMotorbike(ctx, charScreenX, gy, charScale, state.wheelAngle)
    }

    // Draw rider
    drawRider(ctx, charScreenX, gy, charScale, bob, vehicle)

    // Speed dust particles
    if (forward || backward) {
      _drawDust(ctx, charScreenX - (forward ? 30 : -30) * charScale, gy, state.bobTime)
    }

  }, [getKeys, onProgressChange, onWaypointReach, externalKeys])

  useGameLoop(tick, true)

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', width: '100%', height: '100%' }}
      data-testid="game-canvas"
      aria-label="Portfolio game canvas"
    />
  )
}

// ── Internal helpers ──────────────────────────────────────────────────────────

function _drawDust(ctx, x, y, t) {
  const particles = 5
  for (let i = 0; i < particles; i++) {
    const px = x + (Math.sin(t * 3 + i * 1.2) * 8)
    const py = y - (((t * 2 + i * 0.7) % 1) * 20)
    const alpha = 1 - ((t * 2 + i * 0.7) % 1)
    ctx.fillStyle = `rgba(180,150,100,${alpha * 0.5})`
    ctx.beginPath()
    ctx.arc(px, py, 3, 0, Math.PI * 2)
    ctx.fill()
  }
}

function _drawSkillBadges(ctx, W, H, cameraX, t) {
  const SKILL_LIST = [
    { label: 'Python',     color: '#3776AB' },
    { label: 'FastAPI',    color: '#009688' },
    { label: 'Flask',      color: '#888' },
    { label: 'Docker',     color: '#2496ED' },
    { label: 'Claude AI',  color: '#D4A017' },
    { label: 'React',      color: '#61DAFB' },
    { label: 'PostgreSQL', color: '#336791' },
    { label: 'Supabase',   color: '#3ECF8E' },
    { label: 'JavaScript', color: '#F7DF1E' },
    { label: 'Linux',      color: '#FCC624' },
    { label: 'SQL',        color: '#CC2927' },
    { label: 'Java',       color: '#E76F00' },
  ]

  const gy = H * GROUND_Y_FRAC
  SKILL_LIST.forEach((skill, i) => {
    const worldX = (0.80 + i * 0.011) * WORLD_WIDTH
    const sx = worldX - cameraX
    if (sx < -80 || sx > W + 80) return

    const floatY = gy - 80 - Math.sin(t * 0.8 + i * 0.9) * 18

    ctx.fillStyle = skill.color
    const tw = skill.label.length * 7.5 + 16
    ctx.beginPath()
    ctx.roundRect(sx - tw / 2, floatY - 14, tw, 24, 6)
    ctx.fill()

    ctx.fillStyle = _contrastText(skill.color)
    ctx.font = 'bold 11px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(skill.label, sx, floatY + 3)
  })
}

function _contrastText(hex) {
  // Simple luminance check
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  return lum > 140 ? '#000' : '#fff'
}
