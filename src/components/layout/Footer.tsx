import React from 'react'
import './Footer.scss'

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__section">
            <div className="footer__logo">
              <h2>ENA</h2>
              <p>Premium Wines</p>
            </div>
            <p className="footer__copyright">
              © 2024 ENA Wines Inc.<br />
              All rights reserved.
            </p>
          </div>

          <div className="footer__section">
            <h3>Explore</h3>
            <ul>
              <li><a href="#wines">Our Wines</a></li>
              <li><a href="#reserve">Reserve Collection</a></li>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#sustainability">Sustainability</a></li>
              <li><a href="#visit">Visit Us</a></li>
            </ul>
          </div>

          <div className="footer__section">
            <h3>Information</h3>
            <ul>
              <li><a href="#locator">Store Locator</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Use</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
              <li><a href="#cookies">Cookie Preferences</a></li>
            </ul>
          </div>

          <div className="footer__section">
            <h3>Connect</h3>
            <p>Sign up for our newsletter</p>
            <form className="footer__newsletter">
              <input type="email" placeholder="Email" />
              <button type="submit">→</button>
            </form>
            <div className="footer__social">
              <a href="#facebook" aria-label="Facebook">f</a>
              <a href="#instagram" aria-label="Instagram">i</a>
              <a href="#twitter" aria-label="Twitter">t</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>Please drink responsibly. Must be 21+ to purchase.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer