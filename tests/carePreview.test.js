import test from 'node:test'
import assert from 'node:assert/strict'
import {
  applicationPoint,
  drawHair,
  growthDuration,
  growthDelay,
} from '../src/motion/carePreview.js'

test('the serum and follicles line up on the scalp across square and cropped photos', () => {
  for (const [w, h] of [
    [500, 500],
    [340, 244],
    [690, 360],
    [300, 495],
  ]) {
    for (const u of [0, 0.4, 1]) {
      for (const v of [0, 0.45, 1]) {
        const { x, y, rootX, rootY } = applicationPoint('serum', w, h, u, v)
        assert.ok(x > 0 && x < 1 && y > 0 && y < 1)
        assert.ok(rootX >= 250 && rootX <= 395 && rootY >= 315 && rootY < 450)
        const scale = Math.max(w, h) / 820
        assert.ok(Math.abs(w * (x - 0.5) - (rootX - 410) * scale) < 0.001)
        assert.ok(Math.abs(h * (y - 0.5) - (rootY - 410) * scale) < 0.001)
      }
    }
  }
})

test('growth is staggered after absorption and stops at a consistent final frame', () => {
  const point = applicationPoint('serum', 500, 500, 0.4, 0.45)
  assert.ok(growthDelay >= 1700)
  assert.ok(growthDelay + growthDuration < 5000)
  function frame(progress) {
    const tips = []
    const ctx = {
      clearRect() {},
      beginPath() {},
      moveTo() {},
      closePath() {},
      fill() {},
      quadraticCurveTo(x, y, endX, endY) {
        tips.push([endX, endY])
      },
    }
    drawHair(ctx, point, progress)
    return tips
  }
  assert.deepEqual(frame(0), [])
  assert.ok(frame(0.19).length > 0)
  assert.ok(frame(1).length > frame(0.19).length)
  assert.deepEqual(frame(1), frame(2))
})

test('body lotion applies at the requested point with margins for the nozzle', () => {
  assert.deepEqual(applicationPoint('lotion', 500, 500, 0.68, 0.47), { x: 0.68, y: 0.47 })
  assert.deepEqual(applicationPoint('lotion', 500, 500, 0, 0), { x: 0.15, y: 0.22 })
})
