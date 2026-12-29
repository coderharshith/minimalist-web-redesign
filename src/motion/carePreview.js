import { smooth } from './brushMath.js'

export const growthDelay = 1750
export const growthDuration = 1850

const clamp = (value, low, high) => Math.min(high, Math.max(low, value))

// The scalp and canvas share the same 820px square and centered cover crop.
// Constrain the applicator to the exposed parting, away from the hand and forehead.
export function applicationPoint(preview, width, height, u, v) {
  if (preview === 'lotion') {
    return { x: clamp(u, 0.15, 0.85), y: clamp(v, 0.22, 0.62) }
  }
  const side = Math.max(width, height)
  const scalpX = clamp(0.5 + ((u - 0.5) * width) / side, 0.31, 0.477)
  const scalpY = clamp(0.5 + ((v - 0.5) * height) / side, 0.385, 0.545)
  return {
    x: 0.5 + ((scalpX - 0.5) * side) / width,
    y: 0.5 + ((scalpY - 0.5) * side) / height,
    rootX: scalpX * 820,
    rootY: scalpY * 820,
  }
}

// Stable follicles across replays. Tufts fan into the existing hair on each
// side of the part, with the first strands sprouting nearest the serum.
function follicles() {
  let seed = 8045
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const strands = []
  for (let cluster = 0; cluster < 226; cluster++) {
    const y = 264 + random() * 269
    const midline = 388 - 0.39 * (y - 277)
    const x = midline + (random() - 0.56) * (y < 360 ? 181 : 259)
    const right = x > midline + (random() - 0.5) * 104
    const angle = (right ? 0.23 : -0.28) + (random() - 0.5) * 0.86
    const length = 32 + random() * 78
    const count = 1 + Math.floor(random() * 3)
    for (let i = 0; i < count; i++) {
      const direction = angle + (random() - 0.5) * 0.42
      strands.push({
        x: x + random() * 6,
        y: y + random() * 7,
        dx: Math.sin(direction),
        dy: -Math.cos(direction),
        bend: (right ? 1 : -1) * (random() * 41 - 12),
        length: length * (0.67 + random() * 0.48),
        width: 0.52 + random() * 0.93,
        shade: random() > 0.5 ? '#39231f' : '#1b1314',
        opacity: 0.3 + random() * 0.47,
        delay: random() * 0.22,
      })
    }
  }
  return strands
}

const strands = follicles()

export function drawHair(ctx, point, progress) {
  ctx.clearRect(0, 0, 820, 820)
  for (const hair of strands) {
    const { x, y, dx, dy, bend, width, length } = hair
    const distance = Math.hypot(x - point.rootX, y - point.rootY)
    const falloff = 1 - smooth((distance - 87) / 142)
    if (falloff === 0) continue
    const t = smooth((progress - hair.delay - distance * 0.0009) / 0.56)
    if (!t) continue
    const tipX = x + dx * length * t + bend * t * t
    const tipY = y + dy * length * t + Math.abs(bend) * 0.37 * t * t
    const cx = x + dx * length * t * 0.5
    const cy = y + dy * length * t * 0.5
    const r = width * 0.5
    ctx.globalAlpha = hair.opacity * falloff * Math.min(t * 6, 1)
    ctx.fillStyle = hair.shade
    ctx.beginPath()
    ctx.moveTo(x - r, y)
    ctx.quadraticCurveTo(cx - r, cy, tipX, tipY)
    ctx.quadraticCurveTo(cx + r, cy, x + r, y)
    ctx.closePath()
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
