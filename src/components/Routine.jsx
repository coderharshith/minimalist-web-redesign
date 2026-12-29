import { products } from '../data/products'
import { photo } from '../data/images'
import SkinStudy from './SkinStudy'
import Icon from './Icon'

const number = (value) => String(value).padStart(2, '0')

function ProductStep({ product: p, index, active }) {
  const pack = photo(p.pack)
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
          <div className="pack" style={{ '--image': 'url(' + pack + ')' }}>
            <img
              src={pack}
              width="1100"
              height="1600"
              alt={'Minimalist ' + p.name + ' ' + p.type}
            />
          </div>
          <div className="tag small">
            <i /> {number(index + 1)} &nbsp;/&nbsp; {number(products.length)} &emsp; {p.step}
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
            Shop product <Icon name="external" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Routine({ index, visible, pinned, direction, go }) {
  return (
    <section
      className={'routine' + (visible ? ' visible' : '')}
      aria-label="Minimalist best sellers"
      inert={!visible}
      style={{ '--from': direction * 22 + 'px' }}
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
