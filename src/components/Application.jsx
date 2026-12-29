import { useRef, useState, useEffect } from 'react'
import { photo } from '../data/images'
import { useBrush } from '../motion/useBrush'
import Dropper from './Dropper'
import Icon from './Icon'

export default function Application({ product, active, routine = false }) {
  const [revealed, setRevealed] = useState(false)
  const button = useRef(null)
  const timer = useRef(null)
  const base = photo(product.image)
  const glow = routine ? photo('glow') : base
  const { canvas, fallback } = useBrush(button, glow, { skin: true, disabled: !active || revealed })
  const { formula } = product
  const hint =
    formula === 'cream' ? 'Apply cream' : formula === 'gold' ? 'Apply serum' : 'Try a drop'

  useEffect(() => {
    if (!active) setRevealed(false)
    return () => clearTimeout(timer.current)
  }, [active])

  function toggle(event) {
    clearTimeout(timer.current)
    // Give a tap time to dispense before switching the whole photo.
    if (!revealed && event.nativeEvent.pointerType === 'touch') {
      timer.current = setTimeout(() => setRevealed(true), 1250)
    } else setRevealed((value) => !value)
  }

  return (
    <button
      type="button"
      ref={button}
      className="skin"
      data-formula={formula}
      aria-label={
        (revealed ? 'Reset' : hint) + '. ' + product.alt + (routine ? '. AI illustration.' : '.')
      }
      aria-pressed={revealed}
      disabled={!active}
      onClick={toggle}
    >
      <img alt="" loading={routine ? 'eager' : 'lazy'} src={base} />
      {formula === 'gold' && (
        <span className="serum-base" style={{ backgroundImage: 'url(' + glow + ')' }} />
      )}
      <span ref={fallback} className="shine" style={{ backgroundImage: 'url(' + glow + ')' }} />
      <canvas ref={canvas} aria-hidden="true" />
      <Dropper formula={formula} />
      {routine && (
        <span className="skin-hint">
          <Icon name={formula === 'cream' ? 'spark' : 'drop'} />
          <span>{revealed ? 'Reset' : hint}</span>
        </span>
      )}
    </button>
  )
}
