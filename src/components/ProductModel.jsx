import { useEffect, useRef } from 'react'
import { profiles, silhouette } from '../data/profiles'
import { photo } from '../data/images'
import { useMedia } from '../motion/useMedia'

export default function ProductModel({ product, active }) {
  const { pack, name, type } = product
  const frame = useRef(null)
  const canvasRef = useRef(null)
  const interactive = useMedia(
    '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
  )
  const source = photo(pack)
  const rows = profiles[pack]
  const mask = 'outline-' + pack

  useEffect(() => {
    if (!active || !interactive) return
    const host = frame.current,
      canvas = canvasRef.current
    let model,
      raf,
      stopped = false,
      loading = false
    let x = 0,
      y = 0,
      dx = 0,
      dy = 0
    function render() {
      raf = 0
      x += (dx - x) * 0.105
      y += (dy - y) * 0.105
      model.draw(x, y)
      if (Math.abs(dx - x) + Math.abs(dy - y) > 0.001) raf = requestAnimationFrame(render)
    }
    async function load() {
      loading = true
      const image = new Image()
      image.src = source
      try {
        const [module] = await Promise.all([import('../motion/bottle'), image.decode()])
        if (stopped) return
        model = module.mountBottle(canvas, image, rows)
        if (!model) return
        render()
        host.classList.add('modeled')
      } catch {
        // The vector silhouette keeps the product visible without WebGL.
        host.classList.remove('modeled')
      }
    }
    function move(event) {
      const rect = host.getBoundingClientRect()
      dx = event ? ((event.clientX - rect.left) * 2) / rect.width - 1 : 0
      dy = event ? 1 - ((event.clientY - rect.top) * 2) / rect.height : 0
      if (!loading && event) load()
      if (model && !raf) raf = requestAnimationFrame(render)
    }
    const leave = () => move(null)
    const lost = () => host.classList.remove('modeled')
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    canvas.addEventListener('webglcontextlost', lost)
    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('webglcontextlost', lost)
      model?.dispose()
      lost()
    }
  }, [source, rows, active, interactive])

  return (
    <div className="pack" ref={frame} role="img" aria-label={'Minimalist ' + name + ' ' + type}>
      <div className="turntable">
        <div className="bottle">
          <svg aria-hidden="true" viewBox="0 0 300 640">
            <clipPath id={mask}>
              <polygon points={silhouette(rows)} />
            </clipPath>
            <image href={source} width="440" height="640" x="-70" clipPath={'url(#' + mask + ')'} />
          </svg>
          <canvas ref={canvasRef} width="300" height="640" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
