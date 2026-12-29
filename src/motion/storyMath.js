// Scroll distances are measured in small viewport heights (1 = one screen).
export const storyTiming = {
  hold: 0.34,
  enter: 0.86,
  settle: 1.32,
  step: 1.1,
  lastHold: 0.85,
  scrub: 0.56,
}
const { settle, step, lastHold } = storyTiming
export const travel = (count) => settle + (count - 1) * step + lastHold
export const positionFor = (index) => (index < 0 ? 0 : settle + index * step + 0.12)
export function stageAt(position, count) {
  const index = Math.floor((position - settle + 0.18) / step)
  return {
    index: Math.max(0, Math.min(count - 1, index)),
    // Fractional pixels can remain after Home, zoom or rotating a phone.
    scrolling: position > 0.012,
    visible: position >= settle - 0.08,
  }
}

export function fitHeading(stage, slot, heading, mobile) {
  if (mobile) return { x: -stage.offsetWidth * 0.27, y: -stage.offsetHeight * 0.34, scale: 0.32 }
  const scale = Math.min(
    slot.offsetWidth / heading.offsetWidth,
    slot.offsetHeight / heading.offsetHeight,
    0.63,
  )
  return {
    x: slot.offsetLeft + (heading.offsetWidth * scale - stage.offsetWidth) / 2,
    y: slot.offsetTop + (slot.offsetHeight - stage.offsetHeight) / 2,
    scale,
  }
}
