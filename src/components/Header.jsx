import React, { useState } from 'react'
import '../styles/Header.css'

function Header({ currentPage = 'home', navigateTo = () => {} }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = (page) => {
    navigateTo(page)
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
          <h1>Gospoda Do Syta</h1>
        </div>
        <button className="menu-toggle" onClick={toggleMenu}>
          ☰
        </button>
        <nav className={`navigation ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><a onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>Strona główna</a></li>
            <li><a onClick={() => handleNavClick('menu')} style={{ cursor: 'pointer' }}>Menu</a></li>
            <li><a onClick={() => handleNavClick('lunch')} style={{ cursor: 'pointer' }}>Lunch</a></li>
            <li><a onClick={() => handleNavClick('catering')} style={{ cursor: 'pointer' }}>Catering</a></li>
            <li><a onClick={() => handleNavClick('events')} style={{ cursor: 'pointer' }}>Imprezy</a></li>
            <li><a href="https://www.facebook.com/Gospoda-Do-Syta-205122886201142/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="#kontakt">Kontakt</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
