import {
  MAX_SPOTS,
  brushSize,
  overProduct,
  lifeFor,
  trailSize,
  grow,
  coverage,
  creamTrace,
} from './brushMath'

function readAlpha(img) {
  const map = document.createElement('canvas')
  map.width = 384
  map.height = 256
  const ctx = map.getContext('2d')
  ctx.drawImage(img, 0, 0, map.width, map.height)
  return ctx.getImageData(0, 0, map.width, map.height)
}

// Same interaction without WebGL, using radial masks in the fitted image's coordinates.
function mask(element, skin, size, path, count) {
  const spots = []
  for (let i = 0; i < count * 4; i += 4) {
    const x = 50 + (100 * path[i] * size.height) / size.width / (skin ? 1 : 1.22)
    const y = 50 - (100 * path[i + 1]) / (skin ? 1 : 0.88)
    spots.push(
      'radial-gradient(circle ' +
        path[i + 2] * size.height +
        'px at ' +
        x +
        '% ' +
        y +
        '%, rgba(0,0,0,' +
        (skin ? 1 : path[i + 3]) +
        ') 94%, transparent)',
    )
  }
  element.style.maskImage = spots.join(',') || ''
  if (skin) element.style.opacity = count ? '1' : ''
  else element.style.clipPath = count ? 'none' : ''
}

export function bindBrush({ host, canvas, fallback, image, skin, reduced, onExplore }) {
  const alpha = skin ? null : readAlpha(image)
  const pipette = skin && host.querySelector('.dose')
  const cream = host.dataset.formula === 'cream'
  const path = new Float32Array(MAX_SPOTS * 4)
  const trail = []
  const events = new AbortController()
  const listen = (el, type, fn) =>
    el.addEventListener(type, fn, { signal: events.signal, passive: true })
  let frame, size, previous, live, restore, touch, gpu, startGPU
  let active = false,
    disabled = false
  function explore(value) {
    if (skin || active === value) return
    active = value
    onExplore(value)
  }
  function draw(count) {
    if (gpu) gpu.draw(count, !!(pipette && live && !cream))
    else mask(fallback, skin, size, path, count)
  }
  function reset() {
    if (pipette) host.removeAttribute('data-dosing')
    clearTimeout(restore)
    clearTimeout(touch)
    cancelAnimationFrame(frame)
    frame = 0
    live = previous = null
    trail.length = 0
    explore(false)
    draw(0)
  }
  function measure() {
    const { clientWidth: width, clientHeight: height } = host
    if (
      !width ||
      !height ||
      (size && Math.abs(width - size.width) < 0.75 && Math.abs(height - size.height) < 0.75)
    )
      return
    reset()
    size = brushSize(width, height, image.naturalWidth / image.naturalHeight, skin)
    gpu?.resize(size)
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render)
  }
  function render(now) {
    frame = 0
    let count = 0
    function add(point, radius, opacity = 1) {
      const offset = count * 4
      path[offset] = point.x
      path[offset + 1] = point.y
      path[offset + 2] = radius
      path[offset + 3] = opacity
      count++
    }
    if (live) {
      const progress = skin || reduced ? 1 : grow(now - live.start)
      if (progress > 0) add(live, size.radius * progress, cream ? 0 : 1)
      if (progress < 1) schedule()
      if (pipette) {
        host.style.setProperty('--px', size.width / 2 + live.x * size.height + 'px')
        host.style.setProperty('--py', (0.5 - live.y) * size.height + 'px')
      }
    }
    for (let i = trail.length - 1; i >= 0; i--) {
      const point = trail[i],
        age = (now - point.time) / point.life
      if (age >= 1) {
        trail.splice(i, 1)
        continue
      }
      const opening = skin ? 1 : grow(now - point.start)
      const radius = opening * size.radius * point.weight * trailSize(trail.length - 1 - i, age)
      const amount = cream ? creamTrace(now - point.time, now - point.start) : coverage(age)
      if (radius > 0.003) add(point, radius, amount)
    }
    draw(count)
    if (trail.length) schedule()
  }
  const hit = (x, y) => skin || overProduct(x, y, size, alpha)
  function dab(x, y, weight = 0.95) {
    if (reduced || !hit(x, y)) return
    const overlap = trail.findIndex((p) => Math.hypot(p.x - x, p.y - y) < size.radius * 0.45)
    if (overlap !== -1) trail.splice(overlap, 1)
    if (trail.length === MAX_SPOTS - 1) trail.shift()
    const life = lifeFor(trail.length, skin)
    for (const point of trail) point.life = Math.max(point.life, life)
    const time = performance.now()
    trail.push({ x, y, weight, life, time, start: live?.start ?? time })
  }
  function leave() {
    if (pipette) host.removeAttribute('data-dosing')
    clearTimeout(touch)
    if (live) dab(live.x, live.y)
    live = previous = null
    clearTimeout(restore)
    restore = setTimeout(() => explore(false), reduced ? 0 : 140)
    schedule()
  }
  function move(event) {
    if (disabled || !event.isPrimary || !size) return
    if (!skin && event.target.closest('nav,.hero-foot,.offer-seal,.letter-u')) {
      if (live) leave()
      return
    }
    const rect = host.getBoundingClientRect()
    const x = (((event.clientX - rect.left) / rect.width - 0.5) * size.width) / size.height
    const y = 0.5 - (event.clientY - rect.top) / rect.height
    if (!hit(x, y)) {
      if (live) leave()
      return
    }
    clearTimeout(restore)
    clearTimeout(touch)
    explore(true)
    startGPU?.()
    const step = size.radius * 0.62
    const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : Infinity
    // Don't connect a jump from one side of the viewport to the other.
    if (distance >= step) {
      if (distance <= 4 * size.radius) {
        for (let s = step; s < distance; s += step) {
          dab(
            previous.x + ((x - previous.x) * s) / distance,
            previous.y + ((y - previous.y) * s) / distance,
          )
        }
      }
      dab(x, y)
      previous = { x, y }
    }
    if (pipette && !live) host.setAttribute('data-dosing', '')
    live = { x, y, start: live?.start ?? performance.now() }
    if (event.type === 'pointerdown') dab(x, y, 1.15)
    schedule()
  }

  measure()
  const observer = new ResizeObserver(measure)
  observer.observe(host)
  // Only the active study needs a renderer. Load the GPU module outside the critical path.
  startGPU = () => {
    startGPU = null
    import('./brushRenderer')
      .then(({ createRenderer }) => {
        if (events.signal.aborted || !size) return
        gpu = createRenderer(canvas, image, skin, path, cream)
        if (!gpu) return
        gpu.resize(size)
        mask(fallback, skin, size, path, 0)
        schedule()
      })
      .catch(() => {
        gpu = null
      })
  }
  if (!skin) startGPU()
  listen(canvas, 'webglcontextlost', () => {
    gpu?.dispose()
    gpu = null
    schedule()
  })
  listen(host, 'pointermove', move)
  if (pipette) listen(host, 'pointerenter', move)
  listen(host, 'pointerdown', move)
  listen(host, 'pointercancel', leave)
  listen(host, 'pointerleave', (e) => {
    if (e.pointerType === 'mouse') leave()
  })
  listen(host, 'pointerup', (e) => {
    if (e.pointerType !== 'mouse') touch = setTimeout(leave, 1350)
  })
  listen(window, 'blur', reset)
  return {
    setDisabled(value) {
      disabled = value
      if (value) reset()
    },
    dispose() {
      events.abort()
      observer.disconnect()
      reset()
      gpu?.dispose()
    },
  }
}
