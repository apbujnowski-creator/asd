import React from 'react'
import '../styles/Footer.css'

function Footer({ navigateTo = () => {} }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Gospoda Do Syta</h3>
            <p>Tradycyjna polska kuchnia od 1957 roku</p>
          </div>
          
          <div className="footer-section">
            <h4>Szybkie linki</h4>
            <ul>
              <li><a onClick={() => navigateTo('home')} style={{ cursor: 'pointer' }}>Strona główna</a></li>
              <li><a onClick={() => navigateTo('menu')} style={{ cursor: 'pointer' }}>Menu</a></li>
              <li><a onClick={() => navigateTo('lunch')} style={{ cursor: 'pointer' }}>Lunch</a></li>
              <li><a onClick={() => navigateTo('catering')} style={{ cursor: 'pointer' }}>Catering</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Oferta</h4>
            <ul>
              <li><a onClick={() => navigateTo('menu')} style={{ cursor: 'pointer' }}>Nasze menu</a></li>
              <li><a onClick={() => navigateTo('lunch')} style={{ cursor: 'pointer' }}>Lunch</a></li>
              <li><a onClick={() => navigateTo('catering')} style={{ cursor: 'pointer' }}>Catering</a></li>
              <li><a onClick={() => navigateTo('events')} style={{ cursor: 'pointer' }}>Imprezy</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Kontakt</h4>
            <p>📞 <a href="tel:22-812-65-69">22 812 65 69</a></p>
            <p>📧 <a href="mailto:gospoda@do-syta.pl">gospoda@do-syta.pl</a></p>
            <p>📍 V Poprzeczna 604-611<br/>604-611 Warszawa-Anin</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Gospoda Do Syta. Wszystkie prawa zastrzeżone.</p>
          <div className="footer-links">
            <a href="https://www.do-syta.pl/rodo/" target="_blank" rel="noopener noreferrer">RODO</a>
            <a href="https://www.do-syta.pl/polityka-prywatnosci/" target="_blank" rel="noopener noreferrer">Polityka prywatności</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
