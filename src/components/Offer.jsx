import React from 'react'
import '../styles/Offer.css'

function Offer({ navigateTo = () => {} }) {
  const offers = [
    {
      id: 1,
      icon: '🍽️',
      title: 'Nasze menu',
      description: 'Tradycyjne potrawy polskiej kuchni',
      action: () => navigateTo('menu'),
      buttonText: 'ZOBACZ MENU'
    },
    {
      id: 2,
      icon: '🌅',
      title: 'Lunch',
      description: 'Specjalne oferty na lunch',
      action: () => navigateTo('lunch'),
      buttonText: 'ZOBACZ MENU'
    },
    {
      id: 3,
      icon: '📦',
      title: 'Catering',
      description: 'Usługi cateringowe dla firm',
      action: () => navigateTo('catering'),
      buttonText: 'ZOBACZ MENU'
    },
    {
      id: 4,
      icon: '🎉',
      title: 'Imprezy okolicznościowe',
      description: 'Organizacja wyjątkowych imprez',
      action: () => navigateTo('events'),
      buttonText: 'ZOBACZ MENU'
    }
  ]

  return (
    <section className="offer" id="oferta">
      <div className="offer-container">
        <h2>Nasza oferta</h2>
        
        <div className="offer-grid">
          {offers.map(item => (
            <div key={item.id} className="offer-card">
              <div className="offer-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button onClick={item.action} className="offer-btn">
                {item.buttonText}
              </button>
            </div>
          ))}
        </div>
        
        <p className="facebook-note">
          Dodatkowo na naszym Fanpage'u na Facebook-u znajdziecie Państwo naszą kartę dnia.
        </p>
      </div>
    </section>
  )
}

export default Offer
