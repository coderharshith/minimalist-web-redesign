import test from 'node:test'
import assert from 'node:assert/strict'
import { stageAt, positionFor, travel, fitHeading } from '../src/motion/storyMath.js'
import { brushSize, overProduct, lifeFor, trailSize } from '../src/motion/brushMath.js'

test('arrows and deep links land inside each product, including a longer future routine', () => {
  for (const count of [1, 4, 7]) {
    assert.deepEqual(stageAt(0, count), { index: 0, scrolling: false, visible: false })
    for (let index = 0; index < count; index++) {
      const position = positionFor(index)
      assert.ok(position < travel(count))
      assert.deepEqual(stageAt(position, count), { index, scrolling: true, visible: true })
    }
    assert.equal(stageAt(travel(count) + 1, count).index, count - 1)
  }
})

test('a fractional offset at the top keeps navigation and the hero brush active', () => {
  assert.equal(stageAt(0.8 / 720, 4).scrolling, false)
  assert.equal(stageAt(36 / 720, 4).scrolling, true)
})

test('scrubbing backward visits the same sections in reverse order', () => {
  const steps = new Set()
  for (let progress = travel(4); progress >= 0; progress -= 0.02)
    steps.add(stageAt(progress, 4).index)
  assert.deepEqual([...steps], [3, 2, 1, 0])
})

test('desktop heading fits within the left slot without clipping', () => {
  const stage = { offsetWidth: 1280, offsetHeight: 720 }
  const slot = { offsetWidth: 480, offsetHeight: 138, offsetLeft: 67, offsetTop: 29 }
  const heading = { offsetWidth: 910, offsetHeight: 315 }
  const { x, y, scale } = fitHeading(stage, slot, heading, false)
  assert.equal(x + (stage.offsetWidth - heading.offsetWidth * scale) / 2, slot.offsetLeft)
  assert.ok(heading.offsetWidth * scale <= slot.offsetWidth)
  assert.equal(y + stage.offsetHeight / 2, slot.offsetTop + slot.offsetHeight / 2)
})

test('hover ignores transparent edges and off-image positions on a phone and a desktop', () => {
  const alpha = { width: 3, height: 3, data: new Uint8Array(36) }
  alpha.data[4 * 4 + 3] = 255
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
  ]) {
    const box = brushSize(width, height, 1.5, false)
    assert.ok(overProduct(0, 0, box, alpha))
    assert.ok(!overProduct(box.iw * 0.38, 0, box, alpha))
    assert.ok(!overProduct(0, box.ih * 1.1, box, alpha))
    assert.ok(box.iw <= (1.22 * width) / height + 1e-6)
    assert.ok(box.ih <= 0.88)
  }
})

test('a long stroke lingers, then tapers to zero', () => {
  assert.equal(lifeFor(0, false), 4600)
  assert.equal(lifeFor(30, false), 7800)
  assert.ok(lifeFor(10, true) < lifeFor(10, false))
  assert.ok(trailSize(9, 0.1) < trailSize(0, 0.1))
  assert.equal(trailSize(0, 1), 0)
})
