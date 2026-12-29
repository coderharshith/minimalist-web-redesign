import { useEffect, useRef, useState } from 'react'
import { submenus } from '../data/navigation'
import { products, matchesProduct } from '../data/products'
import { careProducts } from '../data/collections'
import { photo } from '../data/images'
import Icon from './Icon'
import Catalog from './Catalog'

const concernPhotos = {
  Acne: 'blemish',
  Pigmentation: 'uneven',
  Oiliness: 'oil',
  Dryness: 'dryness',
  'Hair fall': 'hairfall',
  Dandruff: 'dandruff',
}
function CategoryMenu({ menu, openPanel, navigate }) {
  return (
    <div id="subnav">
      <button onClick={() => openPanel('catalog')} className="back">
        <Icon name="right" />
        All categories
      </button>
      {menu.all && (
        <a
          className="collection-link"
          href={menu.all === 'hair' ? '#hair' : '#body'}
          onClick={navigate}
        >
          <img src={photo(menu.all === 'hair' ? 'growth' : 'wash')} alt="" />
          Explore {menu.all === 'hair' ? 'hair' : 'body'} care <Icon name="right" />
        </a>
      )}
      <div className="subgroups">
        {Object.entries(menu.groups).map(([title, links]) => (
          <section key={title}>
            <h3>{title}</h3>
            {Object.entries(links).map(([label, path]) => (
              <a
                key={label}
                href={
                  'https://beminimalist.co' + (path.startsWith('/') ? path : '/collections/' + path)
                }
              >
                {concernPhotos[label] && (
                  <img className="menu-photo" alt="" src={photo(concernPhotos[label])} />
                )}
                {label}
              </a>
            ))}
          </section>
        ))}
        {menu.all && (
          <a className="shop" href={'https://beminimalist.co/collections/' + menu.all}>
            Shop all {menu.name.toLowerCase()} <Icon name="external" />
          </a>
        )}
      </div>
    </div>
  )
}

function Featured({ search, navigate }) {
  const [query, setQuery] = useState('')
  const matches = (search ? [...products, ...careProducts] : products).filter((product) =>
    matchesProduct(product, query),
  )
  return (
    <>
      {search && (
        <form id="find" action="https://beminimalist.co/search" method="get">
          <label htmlFor="query">Search the Minimalist store</label>
          <div className="input-row">
            <input
              type="search"
              id="query"
              name="q"
              placeholder="Product, ingredient or concern"
              required
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="icon" aria-label="Search full store">
              <Icon name="right" />
            </button>
          </div>
          <p className="small">Featured products</p>
        </form>
      )}
      <div id="sellers">
        {matches.map((product) => (
          <a
            key={product.id}
            data-step={product.id}
            href={
              careProducts.includes(product)
                ? 'https://beminimalist.co/products/' + product.url
                : '#' + product.id
            }
            onClick={careProducts.includes(product) ? undefined : navigate}
          >
            <img src={photo(product.pack)} alt="" />
            <span>
              <b>{product.name}</b>
              <small>
                {product.type} · {product.size}
              </small>
            </span>
            <span>₹{product.price}</span>
            <Icon name="right" />
          </a>
        ))}
        {!matches.length && (
          <p role="status" id="empty">
            No featured match. Press enter to search the full store.
          </p>
        )}
        <a className="shop" href="https://beminimalist.co/collections/best-sellers">
          All best sellers <Icon name="external" />
        </a>
      </div>
    </>
  )
}

const titles = { catalog: 'Shop', find: 'Search', sellers: 'Best Sellers' }

export default function StoreDrawer({ panel, openPanel, navigate }) {
  const ref = useRef(null)
  const menu = submenus[panel]
  const close = () => openPanel(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  useEffect(() => {
    const dialog = ref.current
    dialog.scrollTop = 0
    dialog.querySelector(panel === 'find' ? 'input' : '.close').focus({ preventScroll: true })
  }, [panel])
  return (
    <dialog
      ref={ref}
      aria-labelledby="panel-title"
      onCancel={close}
      onClick={(event) => {
        if (
          event.target === ref.current &&
          event.clientX < ref.current.getBoundingClientRect().left
        )
          close()
      }}
    >
      <div className="drawer">
        <div className="drawer-head">
          <h2 id="panel-title">{menu?.name ?? titles[panel]}</h2>
          <button aria-label="Close" className="round close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {panel === 'catalog' ? (
          <Catalog openPanel={openPanel} navigate={navigate} />
        ) : menu ? (
          <CategoryMenu menu={menu} openPanel={openPanel} navigate={navigate} />
        ) : (
          <Featured search={panel === 'find'} navigate={navigate} />
        )}
      </div>
    </dialog>
  )
}
