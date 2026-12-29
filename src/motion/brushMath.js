export const MAX_SPOTS = 44

// Open from the point of contact. Each mark recedes on its own clock.
export const grow = (ms) => smooth(ms / 265)
export const coverage = (age) => 1 - smooth((age - 0.44) / 0.5)

// A dab briefly leaves a white streak, then the illuminated photo shows through.
export const creamTrace = (elapsed, contact) =>
  smooth((contact - 450) / 220) * (1 - smooth((elapsed - 120) / 890))

export function smooth(n) {
  const x = Math.max(0, Math.min(1, n))
  return x * x * (3 - 2 * x)
}

// The brush, PNG and alpha map all use coordinates relative to the height.
export function brushSize(width, height, aspect, skin) {
  const ratio = width / height
  const ih = skin ? Math.max(1, ratio / aspect) : Math.min(0.88, (1.22 * ratio) / aspect)
  return {
    width,
    height,
    iw: aspect * ih,
    ih,
    radius: skin ? Math.min(0.225, 0.23 * ratio) : Math.min(108 / height, 0.112 * ih),
  }
}

export function overProduct(x, y, size, map) {
  const col = Math.floor((0.5 + x / size.iw) * map.width)
  const row = Math.floor((0.5 - y / size.ih) * map.height)
  return (
    col >= 0 &&
    row >= 0 &&
    col < map.width &&
    row < map.height &&
    map.data[(row * map.width + col) * 4 + 3] > 85
  )
}

export function lifeFor(count, skin) {
  return skin ? 2300 : 4600 + 3200 * smooth(count / 20)
}

export function trailSize(index, age) {
  return (1 - 0.63 * smooth((index - 2) / 14)) * (1 - smooth((age - 0.45) / 0.55))
}
