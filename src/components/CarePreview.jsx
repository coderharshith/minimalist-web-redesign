import { useEffect, useRef, useState } from 'react'
import { photo } from '../data/images'
import { useMedia } from '../motion/useMedia'
import { applicationPoint, drawHair, growthDelay, growthDuration } from '../motion/carePreview'
import Dropper from './Dropper'

function HairGrowth({ point, reduced }) {
  const canvas = useRef(null)
  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    if (!ctx) return
    if (reduced) {
      drawHair(ctx, point, 1)
      return
    }
    let frame
    const start = point.time + growthDelay
    function grow(now) {
      const progress = Math.min(1, (now - start) / growthDuration)
      drawHair(ctx, point, progress)
      if (progress < 1) frame = requestAnimationFrame(grow)
    }
    const timer = setTimeout(
      () => {
        frame = requestAnimationFrame(grow)
      },
      Math.max(0, start - performance.now()),
    )
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [point, reduced])
  return <canvas className="fine-hair" aria-hidden="true" width="820" height="820" ref={canvas} />
}

export default function CarePreview({ product, active }) {
  const [point, setPoint] = useState(null)
  const [fading, setFading] = useState(false)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const timer = useRef(null)
  const hair = product.preview === 'serum'

  useEffect(() => {
    if (!active) {
      setPoint(null)
      setFading(false)
    }
    return () => clearTimeout(timer.current)
  }, [active])

  function apply(event, time = performance.now()) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const keyboard = event.type === 'click' && event.detail === 0
    const u = keyboard ? 0.5 : (event.clientX - bounds.left) / bounds.width
    const v = keyboard ? 0.4 : (event.clientY - bounds.top) / bounds.height
    const target = applicationPoint(product.preview, bounds.width, bounds.height, u, v)
    setPoint({ ...target, time })
  }
  function enter(event) {
    if (event.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    setFading(false)
    if (!point) apply(event)
  }
  function move(event) {
    // Track the pointer until release, then leave the result at the contact point.
    if (event.pointerType === 'mouse' && point && !reduced && performance.now() - point.time < 450)
      apply(event, point.time)
  }
  function leave(event) {
    if (event.pointerType !== 'mouse' || !point) return
    const elapsed = performance.now() - point.time
    const duration = hair ? growthDelay + growthDuration : 2450
    const delay = reduced || elapsed < 450 ? 0 : Math.max(300, duration + 950 - elapsed)
    if (!delay) {
      setPoint(null)
      return
    }
    timer.current = setTimeout(() => {
      setFading(true)
      timer.current = setTimeout(() => {
        setPoint(null)
        setFading(false)
      }, 420)
    }, delay)
  }
  function toggle(event) {
    clearTimeout(timer.current)
    setFading(false)
    if (!point) apply(event)
    else if (event.detail === 0 || performance.now() - point.time > 640) setPoint(null)
  }

  const action = hair
    ? 'Preview serum and illustrated hair growth'
    : 'Preview lotion and smoother skin'
  return (
    <button
      type="button"
      className="skin care-preview"
      aria-label={(point ? 'Reset illustration' : action) + '. ' + product.alt}
      aria-pressed={!!point}
      disabled={!active}
      data-dosing={point ? '' : undefined}
      data-preview={product.preview}
      style={point ? { '--px': point.x * 100 + '%', '--py': point.y * 100 + '%' } : undefined}
      onPointerEnter={enter}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={toggle}
    >
      <img loading="lazy" alt="" src={photo(product.image)} />
      {point && (
        <span className="preview-result" data-fading={fading}>
          {hair ? (
            <HairGrowth point={point} reduced={reduced} />
          ) : (
            <span
              aria-hidden="true"
              className="smooth-patch"
              style={{ backgroundImage: 'url(' + photo('glow') + ')' }}
            />
          )}
          {!reduced && <Dropper formula={hair ? 'clear' : 'cream'} />}
        </span>
      )}
    </button>
  )
}
