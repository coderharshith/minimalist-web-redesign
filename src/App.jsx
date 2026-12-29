import { useState } from 'react'
import { products } from './data/products'
import Hero from './components/Hero'
import Routine from './components/Routine'
import Footer from './components/Footer'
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
    story.go(index)
  }

  return (
    <div className={story.pinned ? 'pinned' : ''}>
      <main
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
      </main>
      <Footer openPanel={openPanel} goHome={navigate} />
      {panel && <StoreDrawer panel={panel} openPanel={openPanel} navigate={navigate} />}
    </div>
  )
}
