import { products } from '../data/products'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ProductModel from './ProductModel'
import SkinStudy from './SkinStudy'
import Icon from './Icon'

const number = (value) => String(value).padStart(2, '0')

function ProductStep({ product: p, index, active }) {
  return (
    <article
      className={'step' + (active ? ' current' : '')}
      id={p.id}
      aria-labelledby={'name-' + p.id}
      style={{ '--accent': p.color }}
      inert={!active}
    >
      <div className="study">
        <div className="heading-space" aria-hidden="true" />
        <SkinStudy product={p} active={active} />
        <div className="notes">
          <h3>
            {p.concern[0]} <em>{p.concern[1]}</em>
          </h3>
          <p>{p.benefit}</p>
          <p className="use">
            <strong>How to use</strong> {p.use}
          </p>
        </div>
      </div>
      <div className="showcase">
        <div className="picture">
          <ProductModel product={p} active={active} />
          <div className="tag small">
            <i /> {number(index + 1)} <span>/ {number(products.length)}</span> {p.step}
          </div>
        </div>
        <div className="details">
          <div className="description">
            <h2 id={'name-' + p.id}>{p.name}</h2>
            <p>
              {p.type} <span>·</span> {p.size}
            </p>
          </div>
          <div className="price">
            ₹{p.price} <s>₹{p.mrp}</s>
          </div>
          <a
            className="shop"
            href={'https://beminimalist.co/products/' + p.url}
            target="_blank"
            rel="noopener"
            aria-label={'Shop ' + p.name + ' on Minimalist, opens in a new tab'}
          >
            Shop {p.step === 'Protect' ? 'sunscreen' : p.type.toLowerCase()}{' '}
            <Icon name="external" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Routine({ index, visible, pinned, direction, go }) {
  const root = useRef(null)
  const previous = useRef(index)
  // Trigger the entire move at a step boundary, so a slow wheel can never
  // leave either pack or two prices suspended halfway through the frame.
  useGSAP(
    () => {
      const from = previous.current
      previous.current = index
      if (!pinned || from === index || !visible) return
      const steps = root.current.querySelectorAll('.step')
      const old = steps[from],
        next = steps[index]
      const parts = (step) => step.querySelectorAll('.tag, .notes, .details')
      const start = direction > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)'
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .set(old, { visibility: 'visible' })
        .to(
          old.querySelector('.turntable'),
          {
            yPercent: -direction * 86,
            scale: 0.86,
            rotation: -direction * 6,
            opacity: 0,
            duration: 0.54,
            ease: 'power2.in',
          },
          0,
        )
        .to(parts(old), { y: -direction * 32, opacity: 0, duration: 0.24 }, 0)
        .to(old.querySelector('figure'), { opacity: 0, duration: 0.24 }, 0.44)
        .to(
          old.querySelector('.skin'),
          { scale: 1.12, yPercent: -direction * 5, duration: 0.72 },
          0,
        )
        .fromTo(
          next.querySelector('figure'),
          { clipPath: start },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.78, ease: 'power3.inOut' },
          0,
        )
        .fromTo(
          next.querySelector('.skin'),
          { scale: 1.2, yPercent: direction * 8 },
          { scale: 1, yPercent: 0, duration: 1.08 },
          0.06,
        )
        .fromTo(
          next.querySelector('.turntable'),
          { yPercent: direction * 106, rotation: direction * 7, scale: 0.84 },
          { yPercent: 0, rotation: 0, scale: 1, duration: 0.92, ease: 'back.out(1.13)' },
          0.28,
        )
        .fromTo(
          parts(next),
          { y: direction * 48, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.065, duration: 0.58 },
          0.24,
        )
        .set(old, { visibility: 'hidden' }, 0.8)
    },
    { scope: root, dependencies: [pinned, index, direction, visible], revertOnUpdate: true },
  )
  return (
    <section
      ref={root}
      className={'routine' + (visible ? ' visible' : '')}
      aria-label="Minimalist best sellers"
      inert={!visible}
    >
      {products.map((p, i) => (
        <ProductStep key={p.id} product={p} index={i} active={!pinned || i === index} />
      ))}
      {pinned && (
        <nav className="controls" aria-label="Routine steps">
          <button
            aria-label="Previous product"
            className="round prev"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <Icon name="right" />
          </button>
          <button
            aria-label="Next product"
            className="round next"
            disabled={index === products.length - 1}
            onClick={() => go(index + 1)}
          >
            <Icon name="right" />
          </button>
        </nav>
      )}
      <p className="sr" role="status">
        {visible && pinned
          ? products[index].name + ' · ' + (index + 1) + ' of ' + products.length
          : ''}
      </p>
    </section>
  )
}
