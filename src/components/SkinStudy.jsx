import { useRef, useState, useEffect } from 'react'
import { photo } from '../data/images'
import { useBrush } from '../motion/useBrush'
import Icon from './Icon'

export default function SkinStudy({ product, active }) {
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    if (!active) setRevealed(false)
  }, [active])
  const button = useRef(null)
  const glow = photo('glow')
  const { canvas, fallback } = useBrush(button, glow, { skin: true, disabled: !active || revealed })
  return (
    <figure>
      <button
        type="button"
        ref={button}
        className="skin"
        aria-label={'Reveal glow on the cheek. ' + product.alt + '. AI illustration.'}
        aria-pressed={revealed}
        onClick={() => setRevealed((value) => !value)}
      >
        <img alt="" width="1536" height="1024" src={photo(product.image)} />
        <span ref={fallback} className="shine" style={{ backgroundImage: 'url(' + glow + ')' }} />
        <canvas ref={canvas} aria-hidden="true" />
        <span className="skin-hint">
          <Icon name="spark" />
          <span>{revealed ? 'Reset' : 'Reveal glow'}</span>
        </span>
      </button>
      <figcaption>AI illustration</figcaption>
    </figure>
  )
}
