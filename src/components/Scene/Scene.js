/**
 * Scene.js — Pure canvas drawing functions for the scrolling world background.
 *
 * The "world" is conceptually WORLD_WIDTH px wide (virtual units).
 * cameraX is the left edge of the viewport in world coords.
 */

import { ZONES } from '../../data/waypoints.js'

export const WORLD_WIDTH = 12000   // virtual world pixels
export const GROUND_Y_FRAC = 0.72  // ground is at 72% of canvas height

// ── Sky / gradient ──────────────────────────────────────────────────────────

/**
 * Draw the sky gradient for the current zone blend.
 */
export function drawSky(ctx, width, height, progress) {
  const zone = _zoneAt(progress)
  const nextZone = _nextZone(progress)
  const blendFrac = _zoneBlend(progress)

  const top = _lerpColor(zone.skyTop, nextZone.skyTop, blendFrac)
  const bot = _lerpColor(zone.skyBottom, nextZone.skyBottom, blendFrac)

  const grad = ctx.createLinearGradient(0, 0, 0, height * GROUND_Y_FRAC)
  grad.addColorStop(0, top)
  grad.addColorStop(1, bot)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height * GROUND_Y_FRAC)
}

// ── Ground ───────────────────────────────────────────────────────────────────

export function drawGround(ctx, width, height, progress) {
  const gy = height * GROUND_Y_FRAC
  const zone = _zoneAt(progress)

  // Main ground strip
  ctx.fillStyle = zone.groundColor
  ctx.fillRect(0, gy, width, height - gy)

  // Road surface
  ctx.fillStyle = _darken(zone.groundColor, 0.2)
  ctx.fillRect(0, gy, width, 12)
}

// ── Road markings ────────────────────────────────────────────────────────────

export function drawRoad(ctx, width, height, cameraX) {
  const gy = height * GROUND_Y_FRAC
  const dashW = 40
  const gap = 30
  const period = dashW + gap
  const startOffset = cameraX % period

  ctx.fillStyle = 'rgba(255,255,255,0.35)'
  for (let dx = -startOffset; dx < width + period; dx += period) {
    ctx.fillRect(dx, gy + 5, dashW, 3)
  }
}

// ── Parallax background layers ────────────────────────────────────────────────

/**
 * Draw background scenery (trees, buildings, hills) with parallax.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} width
 * @param {number} height
 * @param {number} cameraX  Left edge of viewport in world coords
 * @param {number} progress 0–1 world progress
 */
export function drawBackground(ctx, width, height, cameraX, progress) {
  const gy = height * GROUND_Y_FRAC
  const zone = _zoneAt(progress)

  if (zone.id === 'village' || zone.id === 'school') {
    _drawVillageBackground(ctx, width, height, gy, cameraX, progress)
  } else if (zone.id === 'college') {
    _drawCollegeBackground(ctx, width, height, gy, cameraX, progress)
  } else if (zone.id === 'job') {
    _drawCityBackground(ctx, width, height, gy, cameraX, progress)
  } else if (zone.id === 'skills') {
    _drawTechBackground(ctx, width, height, gy, cameraX, progress)
  } else {
    _drawFinishBackground(ctx, width, height, gy, cameraX, progress)
  }
}

// ── Waypoint landmarks ────────────────────────────────────────────────────────

/**
 * Draw a visual marker pole at a waypoint world position.
 */
export function drawWaypointMarker(ctx, worldX, height, cameraX, color, label) {
  const screenX = worldX - cameraX
  const gy = height * GROUND_Y_FRAC

  // Pole
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(screenX, gy)
  ctx.lineTo(screenX, gy - 60)
  ctx.stroke()

  // Flag
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(screenX, gy - 60)
  ctx.lineTo(screenX + 28, gy - 52)
  ctx.lineTo(screenX, gy - 44)
  ctx.closePath()
  ctx.fill()

  // Label
  ctx.fillStyle = '#fff'
  ctx.font = 'bold 9px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(label, screenX + 14, gy - 50)
}

// ── Internal zone helpers ─────────────────────────────────────────────────────

function _zoneAt(progress) {
  return ZONES.find(z => progress >= z.start && progress < z.end) ?? ZONES[ZONES.length - 1]
}

function _nextZone(progress) {
  const idx = ZONES.findIndex(z => progress >= z.start && progress < z.end)
  return ZONES[Math.min(idx + 1, ZONES.length - 1)]
}

function _zoneBlend(progress) {
  const zone = _zoneAt(progress)
  const zoneFrac = (progress - zone.start) / (zone.end - zone.start)
  // Start blending in last 20% of zone
  return Math.max(0, (zoneFrac - 0.8) / 0.2)
}

// ── Drawing helpers ───────────────────────────────────────────────────────────

function _drawVillageBackground(ctx, width, height, gy, cameraX, progress) {
  const isSchool = progress >= 0.15

  // Hills (slow parallax)
  const hillOff = (cameraX * 0.15) % (width * 1.5)
  ctx.fillStyle = '#6BAF44'
  for (let i = -1; i < 3; i++) {
    const hx = i * width * 0.75 - hillOff
    ctx.beginPath()
    ctx.ellipse(hx + width * 0.3, gy - 20, 140, 70, 0, Math.PI, 0)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(hx + width * 0.7, gy - 10, 110, 50, 0, Math.PI, 0)
    ctx.fill()
  }

  // Trees (medium parallax)
  const treeOff = (cameraX * 0.3) % 300
  ctx.fillStyle = '#2E7D32'
  for (let i = -1; i < Math.ceil(width / 300) + 2; i++) {
    const tx = i * 300 - treeOff + 50
    _drawTree(ctx, tx, gy, 0.9)
    _drawTree(ctx, tx + 130, gy, 0.7)
  }

  // Sun
  ctx.fillStyle = '#FFD700'
  ctx.beginPath()
  ctx.arc(width * 0.82, 70, 32, 0, Math.PI * 2)
  ctx.fill()

  if (isSchool) {
    // School building
    const bOff = (cameraX * 0.5) % (WORLD_WIDTH * 0.2)
    _drawBuilding(ctx, width * 0.55 - (cameraX - WORLD_WIDTH * 0.17) * 0.5,
      gy, 200, 130, '#E8D5B7', '🏫 KRP Matriculation HSS')
  }
}

function _drawCollegeBackground(ctx, width, height, gy, cameraX, progress) {
  // Sky-line hills
  const hillOff = (cameraX * 0.1) % (width * 2)
  ctx.fillStyle = '#4A7C59'
  ctx.beginPath()
  ctx.ellipse(width * 0.2 - hillOff * 0.1, gy - 30, 200, 80, 0, Math.PI, 0)
  ctx.fill()

  // Trees (far)
  const treeOff = (cameraX * 0.25) % 260
  for (let i = -1; i < Math.ceil(width / 260) + 2; i++) {
    _drawTree(ctx, i * 260 - treeOff + 20, gy, 1.0)
  }

  // College buildings
  const relX = (progress - 0.35) / 0.2  // 0–1 within college zone
  const bx = width * 0.6 - (cameraX - WORLD_WIDTH * 0.38) * 0.7
  _drawBuilding(ctx, bx, gy, 280, 150, '#D4C5A9', 'Sri Shakthi Institute of Engg & Tech')
  _drawBuilding(ctx, bx - 220, gy, 120, 100, '#C4B59A', '')
}

function _drawCityBackground(ctx, width, height, gy, cameraX, progress) {
  const bOff = (cameraX * 0.4)

  // City skyline
  const buildings = [
    { relX: 0.15, w: 60, h: 160, color: '#546E7A' },
    { relX: 0.28, w: 80, h: 200, color: '#455A64' },
    { relX: 0.42, w: 55, h: 130, color: '#607D8B' },
    { relX: 0.55, w: 90, h: 220, color: '#37474F' },
    { relX: 0.70, w: 70, h: 180, color: '#546E7A' },
    { relX: 0.83, w: 50, h: 150, color: '#455A64' },
  ]

  buildings.forEach(b => {
    const bx = b.relX * WORLD_WIDTH - bOff
    const screenX = bx % (width * 2) - width * 0.5
    ctx.fillStyle = b.color
    ctx.fillRect(screenX, gy - b.h, b.w, b.h)
    // Windows
    ctx.fillStyle = 'rgba(255,220,100,0.6)'
    for (let wy = 10; wy < b.h - 10; wy += 22) {
      for (let wx = 8; wx < b.w - 8; wx += 14) {
        ctx.fillRect(screenX + wx, gy - b.h + wy, 8, 10)
      }
    }
  })

  // Office label
  const offX = width * 0.55 - (cameraX - WORLD_WIDTH * 0.58) * 0.5
  _drawBuilding(ctx, offX, gy, 180, 170, '#37474F', 'Counton AI PVT')
}

function _drawTechBackground(ctx, width, height, gy, cameraX, progress) {
  // Dark gradient already from sky; draw grid lines
  ctx.strokeStyle = 'rgba(100, 200, 255, 0.08)'
  ctx.lineWidth = 1
  const gridOff = cameraX * 0.5 % 60
  for (let x = -gridOff; x < width; x += 60) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, gy)
    ctx.stroke()
  }
  for (let y = 0; y < gy; y += 60) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
}

function _drawFinishBackground(ctx, width, height, gy, cameraX, progress) {
  // Stars
  ctx.fillStyle = '#FFF'
  const starOff = (cameraX * 0.05) % 200
  for (let i = 0; i < 60; i++) {
    const sx = ((i * 97 + 13) % 200) * (width / 200) - starOff
    const sy = ((i * 53 + 7) % 100) * (gy / 100)
    ctx.beginPath()
    ctx.arc(sx % width, sy, 1.5, 0, Math.PI * 2)
    ctx.fill()
  }

  // Finish banner
  const bannerX = width * 0.65 - (cameraX - WORLD_WIDTH * 0.94) * 0.5
  _drawFinishBanner(ctx, bannerX, gy)
}

// ── Primitive drawing helpers ─────────────────────────────────────────────────

function _drawTree(ctx, x, groundY, scale) {
  // Trunk
  ctx.fillStyle = '#5D4037'
  ctx.fillRect(x - 4 * scale, groundY - 40 * scale, 8 * scale, 40 * scale)
  // Canopy (3 circles)
  ctx.fillStyle = '#388E3C'
  ctx.beginPath()
  ctx.arc(x, groundY - 48 * scale, 18 * scale, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x - 12 * scale, groundY - 38 * scale, 14 * scale, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x + 12 * scale, groundY - 38 * scale, 14 * scale, 0, Math.PI * 2)
  ctx.fill()
}

function _drawBuilding(ctx, x, groundY, w, h, color, label) {
  // Main body
  ctx.fillStyle = color
  ctx.fillRect(x - w / 2, groundY - h, w, h)

  // Simple windows
  ctx.fillStyle = 'rgba(150,200,255,0.5)'
  const cols = Math.floor(w / 28)
  const rows = Math.floor(h / 30)
  for (let r = 1; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillRect(x - w / 2 + c * 28 + 8, groundY - h + r * 30 + 5, 14, 16)
    }
  }

  // Label on facade
  if (label) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.fillRect(x - w / 2 + 4, groundY - 32, w - 8, 24)
    ctx.fillStyle = '#fff'
    ctx.font = `bold ${Math.min(10, w / (label.length * 0.6))}px sans-serif`
    ctx.textAlign = 'center'
    ctx.fillText(label, x, groundY - 14)
  }
}

function _drawFinishBanner(ctx, x, groundY) {
  // Two poles
  ctx.strokeStyle = '#FFD700'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.moveTo(x - 80, groundY)
  ctx.lineTo(x - 80, groundY - 120)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x + 80, groundY)
  ctx.lineTo(x + 80, groundY - 120)
  ctx.stroke()

  // Banner
  ctx.fillStyle = '#FFD700'
  ctx.fillRect(x - 80, groundY - 120, 160, 28)

  // Text
  ctx.fillStyle = '#000'
  ctx.font = 'bold 14px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('QUEST COMPLETE!', x, groundY - 101)

  // Checkered finish line
  const squareSize = 12
  const cols = Math.ceil(160 / squareSize)
  for (let col = 0; col < cols; col++) {
    ctx.fillStyle = col % 2 === 0 ? '#FFF' : '#000'
    ctx.fillRect(x - 80 + col * squareSize, groundY - 14, squareSize, 14)
  }
}

// ── Color helpers ─────────────────────────────────────────────────────────────

function _hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function _lerpColor(hexA, hexB, t) {
  const a = _hexToRgb(hexA)
  const b = _hexToRgb(hexB)
  const r = Math.round(a[0] + (b[0] - a[0]) * t)
  const g = Math.round(a[1] + (b[1] - a[1]) * t)
  const bl = Math.round(a[2] + (b[2] - a[2]) * t)
  return `rgb(${r},${g},${bl})`
}

function _darken(hex, amount) {
  const [r, g, b] = _hexToRgb(hex)
  return `rgb(${Math.round(r * (1 - amount))},${Math.round(g * (1 - amount))},${Math.round(b * (1 - amount))})`
}
