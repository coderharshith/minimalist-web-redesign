import Icon from './Icon'
import logo from '../assets/logo.png'
export default function Header({ openPanel, goHome }) {
  return (
    <nav className="navbar" aria-label="Main">
      <button
        className="icon menu-toggle"
        aria-haspopup="dialog"
        onClick={() => openPanel('catalog')}
        aria-label="Menu"
      >
        <Icon name="menu" />
      </button>
      <a className="brand" href="#home" onClick={goHome} aria-label="Minimalist home">
        <img src={logo} width="562" height="96" alt="Minimalist" />
      </a>
      <div className="categories">
        <button aria-haspopup="dialog" onClick={() => openPanel('catalog')}>
          Shop <Icon name="down" />
        </button>
        <button aria-haspopup="dialog" onClick={() => openPanel('sellers')}>
          Best Sellers <Icon name="down" />
        </button>
        <button aria-haspopup="dialog" onClick={() => openPanel('bodycare')}>
          Skin &amp; Body Care <Icon name="down" />
        </button>
        <a href="https://beminimalist.co/collections/baby-care">Baby Care</a>
        <button aria-haspopup="dialog" onClick={() => openPanel('haircare')}>
          Hair Care <Icon name="down" />
        </button>
        <button aria-haspopup="dialog" onClick={() => openPanel('assistants')}>
          AI Assistants <Icon name="down" />
        </button>
      </div>
      <div className="tools">
        <a className="track" href="https://beminimalist.clickpost.ai/">
          Track Order
        </a>
        <button
          className="icon"
          aria-haspopup="dialog"
          onClick={() => openPanel('find')}
          aria-label="Search"
        >
          <Icon name="search" />
        </button>
        <a className="icon account" aria-label="Account" href="https://beminimalist.co/account">
          <Icon name="account" />
        </a>
        <a className="icon" aria-label="Cart" href="https://beminimalist.co/cart">
          <Icon name="bag" />
        </a>
      </div>
    </nav>
  )
}
