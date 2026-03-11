/**
 * Character.js — Pure canvas drawing functions for character + vehicles.
 * All functions accept a CanvasRenderingContext2D and draw at the given
 * (x, y) coordinate (bottom-centre of the character+vehicle composite).
 */

/**
 * Draw a simple bicycle.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x           Bottom-centre x
 * @param {number} y           Bottom y (ground level)
 * @param {number} scale       Size multiplier
 * @param {number} wheelAngle  Rotation in radians (for spin)
 */
export function drawCycle(ctx, x, y, scale, wheelAngle) {
  ctx.save()
  ctx.translate(x, y)

  const r = 16 * scale       // wheel radius
  const sep = 36 * scale     // wheel separation

  // Rear wheel
  _drawWheel(ctx, -sep / 2, -r, r, wheelAngle, '#555')
  // Front wheel
  _drawWheel(ctx, sep / 2, -r, r, wheelAngle, '#555')

  // Frame
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 2.5 * scale
  ctx.beginPath()
  // Chain-stay (rear axle → bottom bracket)
  ctx.moveTo(-sep / 2, -r)
  ctx.lineTo(0, -r * 1.6)
  // Seat tube (bottom bracket → seat)
  ctx.lineTo(-sep * 0.1, -r * 3.0)
  // Down tube (bottom bracket → head tube)
  ctx.moveTo(0, -r * 1.6)
  ctx.lineTo(sep / 2, -r)
  // Top tube
  ctx.moveTo(-sep * 0.1, -r * 3.0)
  ctx.lineTo(sep * 0.35, -r * 2.8)
  // Head tube → front axle
  ctx.lineTo(sep / 2, -r)
  ctx.stroke()

  // Handlebars
  ctx.beginPath()
  ctx.moveTo(sep * 0.35, -r * 2.8)
  ctx.lineTo(sep * 0.5, -r * 3.2)
  ctx.stroke()

  ctx.restore()
}

/**
 * Draw a scooter.
 */
export function drawScooter(ctx, x, y, scale, wheelAngle) {
  ctx.save()
  ctx.translate(x, y)

  const r = 14 * scale
  const sep = 40 * scale

  // Wheels
  _drawWheel(ctx, -sep / 2, -r, r, wheelAngle, '#444')
  _drawWheel(ctx, sep / 2, -r, r, wheelAngle, '#444')

  // Body (rounded rect)
  ctx.fillStyle = '#2196F3'
  ctx.beginPath()
  ctx.roundRect(-sep * 0.4, -r * 3.5, sep * 0.8, r * 2.0, 6 * scale)
  ctx.fill()

  // Seat
  ctx.fillStyle = '#111'
  ctx.beginPath()
  ctx.roundRect(-sep * 0.25, -r * 3.6, sep * 0.5, r * 0.6, 3 * scale)
  ctx.fill()

  // Handlebars
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 2.5 * scale
  ctx.beginPath()
  ctx.moveTo(sep * 0.25, -r * 3.2)
  ctx.lineTo(sep * 0.4, -r * 3.6)
  ctx.lineTo(sep * 0.55, -r * 3.5)
  ctx.stroke()

  // Fork (front)
  ctx.beginPath()
  ctx.moveTo(sep * 0.3, -r * 1.5)
  ctx.lineTo(sep / 2, -r)
  ctx.stroke()

  ctx.restore()
}

/**
 * Draw a motorbike.
 */
export function drawMotorbike(ctx, x, y, scale, wheelAngle) {
  ctx.save()
  ctx.translate(x, y)

  const r = 18 * scale
  const sep = 50 * scale

  // Wheels
  _drawWheel(ctx, -sep / 2, -r, r, wheelAngle, '#333')
  _drawWheel(ctx, sep / 2, -r, r, wheelAngle, '#333')

  // Engine/body
  ctx.fillStyle = '#E53935'
  ctx.beginPath()
  ctx.roundRect(-sep * 0.35, -r * 3.2, sep * 0.7, r * 1.8, 8 * scale)
  ctx.fill()

  // Fuel tank
  ctx.fillStyle = '#B71C1C'
  ctx.beginPath()
  ctx.roundRect(-sep * 0.2, -r * 3.5, sep * 0.4, r * 0.8, 4 * scale)
  ctx.fill()

  // Seat
  ctx.fillStyle = '#111'
  ctx.beginPath()
  ctx.roundRect(-sep * 0.3, -r * 3.6, sep * 0.6, r * 0.55, 4 * scale)
  ctx.fill()

  // Handlebars
  ctx.strokeStyle = '#222'
  ctx.lineWidth = 3 * scale
  ctx.beginPath()
  ctx.moveTo(sep * 0.2, -r * 3.3)
  ctx.lineTo(sep * 0.4, -r * 3.7)
  ctx.lineTo(sep * 0.58, -r * 3.55)
  ctx.stroke()

  // Exhaust pipe
  ctx.strokeStyle = '#888'
  ctx.lineWidth = 2 * scale
  ctx.beginPath()
  ctx.moveTo(-sep * 0.35, -r * 1.8)
  ctx.lineTo(-sep * 0.6, -r * 1.4)
  ctx.lineTo(-sep * 0.65, -r * 0.8)
  ctx.stroke()

  ctx.restore()
}

/**
 * Draw the rider (stick figure) sitting on the vehicle.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x
 * @param {number} y          Ground level
 * @param {number} scale      Adult = 1.0
 * @param {number} bob        Vertical bob offset in px
 * @param {string} vehicle    'cycle' | 'scooter' | 'motorbike'
 */
export function drawRider(ctx, x, y, scale, bob, vehicle) {
  ctx.save()
  ctx.translate(x, y + bob)

  // Seat heights vary per vehicle
  const seatHeight = _seatHeight(vehicle, scale)
  const bodyScale = scale * (vehicle === 'cycle' ? 0.9 : 1.0)

  const headR = 9 * bodyScale
  const torsoH = 18 * bodyScale
  const legLen = 14 * bodyScale

  // Seat y (negative = upward from ground)
  const sy = seatHeight

  // Torso
  const torsoTop = sy - torsoH
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 2.5 * bodyScale
  ctx.beginPath()
  ctx.moveTo(0, sy)
  ctx.lineTo(0, torsoTop)
  ctx.stroke()

  // Head
  ctx.fillStyle = '#FFCC80'
  ctx.beginPath()
  ctx.arc(0, torsoTop - headR, headR, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#888'
  ctx.lineWidth = 1.5 * bodyScale
  ctx.stroke()

  // Helmet (for motorbike) or hair
  if (vehicle === 'motorbike') {
    ctx.fillStyle = '#1565C0'
    ctx.beginPath()
    ctx.arc(0, torsoTop - headR, headR * 1.1, Math.PI, 0)
    ctx.fill()
  } else {
    // Simple hair
    ctx.fillStyle = '#4E342E'
    ctx.beginPath()
    ctx.arc(0, torsoTop - headR, headR * 0.9, Math.PI * 1.1, Math.PI * -0.1)
    ctx.fill()
  }

  // Arms
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 2 * bodyScale
  ctx.beginPath()
  ctx.moveTo(0, torsoTop + 4 * bodyScale)
  ctx.lineTo(8 * bodyScale, torsoTop - 2 * bodyScale)  // toward handlebars
  ctx.stroke()

  // Legs
  ctx.beginPath()
  ctx.moveTo(0, sy)
  ctx.lineTo(-6 * bodyScale, sy + legLen)  // rear leg
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(0, sy)
  ctx.lineTo(5 * bodyScale, sy + legLen * 0.7)
  ctx.stroke()

  ctx.restore()
}

// ── Internal helpers ────────────────────────────────────────────────

function _drawWheel(ctx, cx, cy, r, angle, color) {
  // Tyre
  ctx.strokeStyle = color
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.stroke()

  // Hub
  ctx.fillStyle = '#777'
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.15, 0, Math.PI * 2)
  ctx.fill()

  // Spokes (rotate with angle)
  ctx.strokeStyle = '#999'
  ctx.lineWidth = 1.2
  const spokeCount = 6
  for (let i = 0; i < spokeCount; i++) {
    const a = angle + (Math.PI * 2 * i) / spokeCount
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85)
    ctx.stroke()
  }
}

function _seatHeight(vehicle, scale) {
  const heights = { cycle: -40, scooter: -50, motorbike: -54 }
  return (heights[vehicle] ?? -44) * scale
}

/**
 * Returns which vehicle type to use based on world progress (0–1).
 */
export function vehicleForProgress(progress) {
  if (progress < 0.35) return 'cycle'
  if (progress < 0.55) return 'scooter'
  return 'motorbike'
}

/**
 * Returns character scale (0.7 – 1.0) based on world progress.
 */
export function scaleForProgress(progress) {
  return 0.7 + progress * 0.3
}
