import React, { useState, useEffect } from 'react'
import './Header.scss'

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <nav className="header__nav">
          <button 
            className="header__mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className="header__logo">
            <a href="/">
              <h1>ENA</h1>
              <span className="header__tagline">Premium Wines</span>
            </a>
          </div>

          <ul className={`header__menu ${isMobileMenuOpen ? 'header__menu--open' : ''}`}>
            <li><a href="#wines">Our Wines</a></li>
            <li><a href="#reserve">Reserve Collection</a></li>
            <li><a href="#story">Our Story</a></li>
            <li><a href="#sustainability">Sustainability</a></li>
            <li><a href="#cocktails">Wine Cocktails</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="header__actions">
            <a href="#find" className="header__button">Find Us</a>
            <a href="#buy" className="header__button header__button--primary">Buy Now</a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header