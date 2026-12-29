import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { collections } from '../data/collections'
import { photo } from '../data/images'
import Icon from './Icon'
import CarePack from './CarePack'
import CarePreview from './CarePreview'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function CareSection({ group, number }) {
  const featured = group.items.findIndex((item) => item.preview)
  const [selected, select] = useState(Math.max(0, featured))
  const title = group.name + ' care'
  return (
    <section
      className="care-section"
      id={group.id}
      aria-label={title}
      data-interactive={featured !== -1}
    >
      <div className="care-heading">
        <h2>
          {group.name} <em>care</em>
        </h2>
        <a href={'https://beminimalist.co/collections/' + group.path} className="store-link">
          Shop all {title.toLowerCase()} <Icon name="external" />
        </a>
      </div>
      <div className="collection-grid">
        <div className="concern-photo">
          {group.items.map((p, i) => (
            <div
              className="concern-layer"
              key={p.id}
              aria-hidden={i !== selected}
              inert={i !== selected}
            >
              {p.preview ? (
                <CarePreview product={p} active={i === selected} />
              ) : (
                <img className="still-photo" loading="lazy" src={photo(p.image)} alt={p.alt} />
              )}
              <div className="concern-caption">
                <span className="small">
                  {p.type}
                  {p.preview && ' · Illustration'}
                </span>
                <h3>
                  {p.concern[0]} <em>{p.concern[1]}</em>
                </h3>
                <p>{p.benefit}</p>
              </div>
            </div>
          ))}
          <button
            className="round"
            onClick={() => select(1 - selected)}
            aria-label={'Show ' + group.items[1 - selected].concern.join(' ').toLowerCase()}
          >
            <Icon name="right" />
          </button>
        </div>
        {group.items.map((p, i) => (
          <article
            key={p.id}
            className="care-card"
            data-preview={p.preview}
            onPointerEnter={(e) => {
              if (featured !== -1 && e.pointerType === 'mouse') select(i)
            }}
            onFocus={featured !== -1 ? () => select(i) : undefined}
          >
            <a
              href={'https://beminimalist.co/products/' + p.url}
              rel="noopener"
              target="_blank"
              aria-label={
                'Shop ' +
                p.name +
                ' ' +
                p.type +
                ' for ₹' +
                p.price +
                ' on Minimalist, opens in a new tab'
              }
            >
              <div className="care-art">
                <CarePack id={p.id} />
                <span className="round">
                  <Icon name="external" />
                </span>
              </div>
              <div className="card-caption">
                <p>
                  {p.type} <span>·</span> {p.size}
                </p>
                <h3>{p.name}</h3>
                <div className="card-price">
                  ₹{p.price} <s>₹{p.mrp}</s>
                </div>
              </div>
            </a>
            <button
              type="button"
              className="concern-tab"
              aria-pressed={selected === i}
              onClick={() => select(i)}
            >
              <img src={photo(p.image)} alt="" loading="lazy" />
              {p.concern.join(' ')}
            </button>
          </article>
        ))}
      </div>
      <span className="sr">
        Collection {number} of {collections.length}
      </span>
    </section>
  )
}

export default function Collections({ navigate }) {
  const root = useRef(null)
  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const groups = root.current.querySelectorAll('.care-section[data-interactive="true"]')
        for (const section of groups) {
          const heading = section.querySelector('.care-heading')
          const photo = section.querySelector('.concern-photo')
          const card = section.querySelector('.care-card[data-preview]')
          gsap.from(heading, {
            y: 38,
            opacity: 0,
            ease: 'power3.out',
            duration: 0.8,
            scrollTrigger: { trigger: section, start: 'top 92%', once: true },
          })
          gsap.from(photo, {
            clipPath: 'inset(100% 0 0 0)',
            duration: 0.96,
            ease: 'power2.out',
            scrollTrigger: { trigger: photo, start: 'top 96%', once: true },
          })
          gsap.from(card, {
            y: 110,
            autoAlpha: 0,
            duration: 1.04,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 96%', once: true },
          })
        }
      })
      return () => media.revert()
    },
    { scope: root },
  )
  return (
    <div className="collections" ref={root}>
      <nav className="care-nav" aria-label="Shop by category">
        <span className="small">Shop by category</span>
        {collections.map((group) => (
          <a href={'#' + group.id} key={group.id} onClick={navigate}>
            {group.name} care <Icon name="right" />
          </a>
        ))}
      </nav>
      {collections.map((group, i) => (
        <CareSection key={group.id} group={group} number={i + 1} />
      ))}
      <section className="philosophy">
        <div>
          <span className="small">Inside Minimalist</span>
          <h2>
            What’s in the <em>formula?</em>
          </h2>
          <a className="store-link" href="https://beminimalist.co/pages/our-values">
            Our values <Icon name="external" />
          </a>
        </div>
        <div className="values">
          <h3>Ingredients in plain sight</h3>
          <p>
            Each formula lists its ingredients and the strength of its key actives, so you can
            compare products before choosing one.
          </p>
          <h3>Developed in-house</h3>
          <p>
            Minimalist’s lab team sources ingredients from around the world and develops each
            formula around a specific concern.
          </p>
        </div>
      </section>
    </div>
  )
}
