import { useRef } from 'react'
import Header from './Header'
import Icon from './Icon'
import { products } from '../data/products'
import { photo } from '../data/images'
import collection from '../assets/hero.png'
import { useBrush } from '../motion/useBrush'
import { useMedia } from '../motion/useMedia'

export default function Hero({ openPanel, navigate, disabled, scrolling }) {
  const hero = useRef(null)
  const pointer = useMedia('(hover:hover) and (pointer:fine)')
  const { canvas, fallback, exploring } = useBrush(hero, collection, {
    disabled: disabled || scrolling,
  })
  return (
    <header
      ref={hero}
      className={['hero', exploring && 'exploring', scrolling && 'in-scroll']
        .filter(Boolean)
        .join(' ')}
    >
      <div className="hero-copy">
        <div className="hero-pop">
          <h1
            className="hero-heading"
            aria-label="Minimalist makes you more bright, more clear and more confident."
          >
            <span className="line">
              <span>Minimalist</span>{' '}
              <span>
                makes yo<span className="letter-u">u</span>
              </span>
            </span>
            <span className="line">
              <span>
                more <em>bright,</em>
              </span>{' '}
              <span>
                more <em>clear</em>
              </span>
            </span>
            <span className="line">
              <span>and more</span>{' '}
              <span>
                <em>confident.</em>
              </span>
            </span>
          </h1>
        </div>
      </div>
      <img
        ref={fallback}
        id="products"
        alt="Minimalist skin care essentials"
        width="1536"
        height="1024"
        src={collection}
        fetchPriority="high"
      />
      <canvas ref={canvas} id="reveal" aria-hidden="true" />
      <a
        className="offer-seal"
        href="https://beminimalist.co/pages/minimalist-b2g1-offer"
        aria-label="Buy two, get the third free. Shop the offer"
      >
        <span className="offer-motion">
          <span className="offer-paper">
            <strong>Buy 2</strong>Get 3rd free
            <span className="offer-action">
              Shop now <Icon name="external" />
            </span>
          </span>
        </span>
      </a>
      <Header openPanel={openPanel} goHome={navigate} />
      <div className="hero-foot">
        <div className="hint small">
          <i />
          <span>{pointer ? 'Brush over the center to reveal' : 'Tap or drag over the center'}</span>
        </div>
        <a href={'#' + products[0].id} onClick={navigate} className="explore">
          <span className="thumbs">
            {products.map((p) => (
              <img key={p.id} src={photo(p.pack)} alt="" />
            ))}
          </span>
          Explore the routine <Icon name="right" />
        </a>
      </div>
    </header>
  )
}
