import { useEffect, useRef, useState } from 'react'
import { bindBrush } from './brush'
import { useMedia } from './useMedia'

export function useBrush(host, source, { skin = false, disabled }) {
  const canvas = useRef(null)
  const fallback = useRef(null)
  const controller = useRef(null)
  const paused = useRef(disabled)
  const [exploring, setExploring] = useState(false)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    let stopped = false
    const image = new Image()
    image.src = source
    image
      .decode()
      .then(() => {
        if (stopped) return
        controller.current = bindBrush({
          host: host.current,
          canvas: canvas.current,
          fallback: fallback.current,
          image,
          skin,
          reduced,
          onExplore: setExploring,
        })
        controller.current.setDisabled(paused.current)
      })
      .catch((error) => console.warn('Could not initialize the brush', error))
    return () => {
      stopped = true
      controller.current?.dispose()
      controller.current = null
    }
  }, [host, source, skin, reduced])

  useEffect(() => {
    paused.current = disabled
    controller.current?.setDisabled(disabled)
  }, [disabled])

  return { canvas, fallback, exploring }
}
