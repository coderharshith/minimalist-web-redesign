import { useState } from 'react'
import { products } from './data/products'
import Hero from './components/Hero'
import Routine from './components/Routine'
import Footer from './components/Footer'
import Collections from './components/Collections'
import StoreDrawer from './components/StoreDrawer'
import { useStory } from './motion/useStory'

export default function App() {
  const [panel, openPanel] = useState(null)
  const story = useStory()

  function navigate(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    openPanel(null)
    const index = products.findIndex((p) => '#' + p.id === event.currentTarget.hash)
    if (index !== -1 || event.currentTarget.hash === '#home') story.go(index)
    else {
      const hash = event.currentTarget.hash
      if (location.hash !== hash) history.pushState(null, '', hash)
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
        }),
      )
    }
  }

  return (
    <div className={story.pinned ? 'pinned' : ''}>
      <main>
        <div
          ref={story.root}
          id="home"
          className="story"
          style={{ '--travel': story.travel * 100 + 'svh' }}
        >
          <div className="stage">
            <Hero
              scrolling={story.scrolling}
              disabled={!!panel}
              openPanel={openPanel}
              navigate={navigate}
            />
            <Routine
              index={story.index}
              visible={story.visible}
              direction={story.direction}
              pinned={story.pinned}
              go={story.go}
            />
          </div>
        </div>
        <Collections navigate={navigate} />
      </main>
      <Footer openPanel={openPanel} goHome={navigate} />
      {panel && <StoreDrawer panel={panel} openPanel={openPanel} navigate={navigate} />}
    </div>
  )
}
