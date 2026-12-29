import { useCallback, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { products } from '../data/products'
import { useMedia } from './useMedia'
import { fitHeading, stageAt, positionFor, travel, storyTiming as timing } from './storyMath'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)

const count = products.length
const distance = travel(count)
const home = { ...stageAt(0, count), direction: 1 }

export function useStory() {
  const root = useRef(null)
  const scrollTween = useRef(null)
  const pinned = !useMedia('(prefers-reduced-motion: reduce), (max-height:605px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const [state, setState] = useState(home)

  // Layout is measured at setup and refresh. GSAP only interpolates transforms and
  // opacity during a scroll. React receives changes at the boundaries of a step.
  useGSAP(
    () => {
      if (!pinned) return
      const story = root.current
      const stage = story.querySelector('.stage')
      const heading = story.querySelector('h1')
      const slot = story.querySelector('.heading-space')
      const lines = [...heading.children]
      const mobile = window.matchMedia('(max-width:760px)')
      let target
      function measure() {
        target = fitHeading(stage, slot, heading, mobile.matches)
      }
      measure()
      let last = home
      // The pop is independent of the scroll speed and never displaces the type at rest.
      const pop = gsap
        .timeline({ paused: true })
        .to('.hero-pop', { scale: 0.88, duration: 0.23, ease: 'power2.out' })
        .to('.hero-pop', { scale: 1.025, duration: 0.5, ease: 'power2.inOut' })
        .to('.hero-pop', { scale: 1, duration: 0.4, ease: 'sine.out' })

      const timeline = gsap.timeline({
        defaults: { ease: 'sine.inOut' },
        scrollTrigger: {
          trigger: story,
          start: 'top top',
          end: () => '+=' + (story.offsetHeight - stage.offsetHeight),
          scrub: timing.scrub,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
        },
      })
      // Leave space for the study before the product reaches its final position.
      const duration = timing.settle - timing.hold - 0.11
      timeline
        .to({}, { duration: distance }, 0)
        .fromTo(
          '.offer-motion',
          { rotationX: 0, rotationY: 0, rotation: 0, yPercent: 0 },
          { rotationX: -22, rotationY: 15, rotation: -8, yPercent: -6, duration: 0.12 },
          0,
        )
        .to(
          '.offer-motion',
          { rotationX: 17, rotationY: -13, rotation: 5, yPercent: 2, duration: 0.13 },
          0.12,
        )
        .to(
          '.offer-motion',
          {
            rotationX: -38,
            rotationY: 24,
            rotation: -10,
            yPercent: -28,
            duration: 0.19,
          },
          0.25,
        )
        .fromTo('.offer-seal', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.19 }, 0.25)
        .fromTo(
          '.hero-copy',
          { x: 0, y: 0, scale: 1 },
          {
            x: () => target.x,
            y: () => target.y,
            scale: () => target.scale,
            duration,
            force3D: true,
          },
          timing.hold,
        )
        .fromTo(
          lines,
          { x: 0 },
          { x: (_, line) => (mobile.matches ? 0 : -line.firstElementChild.offsetLeft), duration },
          timing.hold,
        )
        .fromTo(
          '.hero-copy',
          { opacity: 1 },
          { opacity: () => (mobile.matches ? 0 : 1), duration: 0.32 },
          0.42,
        )
        .fromTo(
          '.routine',
          { y: () => stage.offsetHeight * 0.15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            ease: 'power2.out',
            force3D: true,
          },
          timing.enter,
        )
        .fromTo(
          '.routine .pack',
          { yPercent: 72, scale: 0.86 },
          { yPercent: 0, scale: 1, duration: 0.55, ease: 'power3.out' },
          timing.enter,
        )
        .fromTo(
          '.routine .study',
          { opacity: 0, yPercent: 24 },
          { opacity: 1, yPercent: 0, duration: 0.4, ease: 'sine.out' },
          timing.enter + 0.14,
        )

      function update() {
        const position = timeline.time()
        const next = stageAt(position, count)
        if (
          last.scrolling === next.scrolling &&
          last.visible === next.visible &&
          last.index === next.index
        )
          return
        if (!last.scrolling && next.scrolling && position < timing.hold) pop.restart()
        if (!next.scrolling || next.visible) pop.pause(0)
        const direction = Math.sign(next.index - last.index) || last.direction
        last = { ...next, direction }
        setState(last)
      }
      timeline.eventCallback('onUpdate', update)
      timeline.scrollTrigger.refresh()
      setState({ ...stageAt(timeline.time(), count), direction: 1 })
      let mounted = true
      document.fonts.ready.then(() => {
        if (mounted) ScrollTrigger.refresh()
      })
      return () => {
        mounted = false
      }
    },
    { scope: root, dependencies: [pinned], revertOnUpdate: true },
  )

  const move = useCallback(
    (index, instant = false) => {
      const story = root.current
      const origin = story.getBoundingClientRect().top + window.scrollY
      const available = story.offsetHeight - story.querySelector('.stage').offsetHeight
      const top =
        index < 0
          ? origin
          : pinned
            ? origin + (available * positionFor(index)) / distance
            : document.getElementById(products[index].id).getBoundingClientRect().top +
              window.scrollY
      scrollTween.current?.kill()
      if (instant || reduced) window.scrollTo({ top, behavior: 'instant' })
      else
        scrollTween.current = gsap.to(window, {
          scrollTo: { y: top, autoKill: true },
          duration: 0.88,
          ease: 'power2.inOut',
          overwrite: 'auto',
        })
    },
    [pinned, reduced],
  )

  const go = useCallback(
    (index) => {
      const hash = index < 0 ? '#home' : '#' + products[index].id
      if (location.hash !== hash) history.pushState(null, '', hash)
      move(index)
    },
    [move],
  )

  useGSAP(
    () => {
      function jump() {
        const index = products.findIndex((p) => '#' + p.id === location.hash)
        if (index >= 0 || location.hash === '#home') move(index, true)
        else {
          const section = document.getElementById(location.hash.slice(1))
          if (section?.matches('.care-section')) section.scrollIntoView({ behavior: 'instant' })
        }
      }
      const frame = requestAnimationFrame(jump)
      window.addEventListener('hashchange', jump)
      return () => {
        cancelAnimationFrame(frame)
        window.removeEventListener('hashchange', jump)
        scrollTween.current?.kill()
      }
    },
    { dependencies: [move], revertOnUpdate: true },
  )

  useGSAP(
    () => {
      if (!pinned || !state.visible) return
      function key(event) {
        if (
          event.defaultPrevented ||
          document.querySelector('dialog[open]') ||
          event.altKey ||
          event.metaKey
        )
          return
        if (root.current.querySelector('.stage').getBoundingClientRect().top < 0) return
        if (event.key === 'ArrowRight' && state.index < count - 1) go(state.index + 1)
        if (event.key === 'ArrowLeft' && state.index > 0) go(state.index - 1)
      }
      window.addEventListener('keydown', key)
      return () => window.removeEventListener('keydown', key)
    },
    { dependencies: [go, pinned, state.index, state.visible], revertOnUpdate: true },
  )

  return { root, pinned, go, travel: distance, ...(pinned ? state : { ...home, visible: true }) }
}
