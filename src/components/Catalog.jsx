import Icon from './Icon'
import { collections } from '../data/collections'
import { photo } from '../data/images'
export default function Catalog({ openPanel, navigate }) {
  return (
    <div id="catalog">
      <div className="shop-grid">
        {collections.map((group) => (
          <a key={group.id} href={'#' + group.id} onClick={navigate}>
            <img alt="" src={photo(group.items[0].image)} />
            {group.name} care <Icon name="right" />
          </a>
        ))}
      </div>
      <div className="menu-list">
        <button aria-haspopup="dialog" onClick={() => openPanel('sellers')}>
          Best Sellers <Icon name="right" />
        </button>
        <button aria-haspopup="dialog" onClick={() => openPanel('bodycare')}>
          Skin &amp; Body Care <Icon name="right" />
        </button>
        <button aria-haspopup="dialog" onClick={() => openPanel('haircare')}>
          Hair Care <Icon name="right" />
        </button>
        <a href="https://beminimalist.co/collections/lip-treatment">Lip</a>
        <a href="https://beminimalist.co/collections/new-launches">New Launches</a>
        <button aria-haspopup="dialog" onClick={() => openPanel('assistants')}>
          AI Assistants <Icon name="right" />
        </button>
      </div>
      <div className="quick">
        <a href="https://beminimalist.co/account">Account</a>
        <a href="https://beminimalist.clickpost.ai/">Track Order</a>
      </div>
      <a className="shop" href="https://beminimalist.co/collections/all">
        Shop all <Icon name="external" />
      </a>
    </div>
  )
}
