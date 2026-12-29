import Icon from './Icon'
import logo from '../assets/logo.png'
export default function Footer({ openPanel, goHome }) {
  return (
    <footer>
      <div className="foot-main">
        <div className="identity">
          <a href="#home" onClick={goHome} aria-label="Minimalist home">
            <img src={logo} width="562" height="96" alt="Minimalist" />
          </a>
          <p>Skin, hair, body &amp; baby care.</p>
          <a href="https://beminimalist.co/collections/all" className="store-link">
            Shop all products <Icon name="external" />
          </a>
        </div>
        <div className="group">
          <h2>Shop</h2>
          <button aria-haspopup="dialog" onClick={() => openPanel('sellers')}>
            Best Sellers
          </button>
          <a href="#body" onClick={goHome}>
            Body Care
          </a>
          <a href="#hair" onClick={goHome}>
            Hair Care
          </a>
          <a href="https://beminimalist.co/collections/lip-treatment">Lip</a>
          <a href="#baby" onClick={goHome}>
            Baby Care
          </a>
        </div>
        <div className="group">
          <h2>Minimalist</h2>
          <a href="https://beminimalist.co/pages/about">About Us</a>
          <a href="https://beminimalist.co/pages/our-values">Our Values</a>
          <a href="https://beminimalist.co/pages/skin-insights">Skin Insights</a>
          <a href="https://beminimalist.co/pages/blogs">Journal</a>
          <a href="https://www.instagram.com/beminimalist__/">
            Instagram <Icon name="external" />
          </a>
        </div>
        <div className="group">
          <h2>Support</h2>
          <a href="https://beminimalist.co/pages/faqs">FAQs</a>
          <a href="https://beminimalist.clickpost.ai/">Track Order</a>
          <a href="https://beminimalist.co/pages/return-refund-policy">Returns &amp; Refunds</a>
          <a href="https://beminimalist.co/pages/get-in-touch">Contact Us</a>
        </div>
        <a href="#home" onClick={goHome} className="round top" aria-label="Back to top">
          <Icon name="right" />
        </a>
      </div>
      <div className="legal">
        <span>© 2026 Minimalist</span>
        <span>Routine images are illustrative. Prices may change at the store.</span>
        <a href="https://beminimalist.co/pages/terms">Terms</a>
        <a href="https://beminimalist.co/pages/cookie-policy">Cookies</a>
      </div>
    </footer>
  )
}
