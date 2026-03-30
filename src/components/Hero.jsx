import React from 'react'
import '../styles/Hero.css'

function Hero({ navigateTo = () => {} }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h2>Gospoda Do Syta</h2>
        <p>Tradycyjna polska kuchnia od 1957 roku</p>
        <div className="cta-buttons">
          <button className="btn btn-primary" onClick={() => navigateTo('menu')}>
            Zamawiaj online
          </button>
          <button className="btn btn-secondary" onClick={() => navigateTo('menu')}>
            Poznaj naszą ofertę
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
