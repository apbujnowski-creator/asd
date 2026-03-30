import React from 'react'
import '../styles/Platforms.css'

function Platforms() {
  const platforms = [
    {
      name: 'Pyszne.pl',
      icon: '🍕',
      url: 'https://pyszne.pl/do-syta-gospoda-warszawa'
    },
    {
      name: 'Uber Eats',
      icon: '🚴',
      url: 'https://www.ubereats.com/pl/warsaw/food-delivery/gospoda-do-syta/dZo-0kbxTc-XFNgIaL0b2w'
    },
    {
      name: 'Bolt Food',
      icon: '⚡',
      url: 'https://food.bolt.eu/pl-PL/307-warsaw/p/56452-gospoda-do-syta'
    },
    {
      name: 'Glovo',
      icon: '🛴',
      url: 'https://glovoapp.com/pl/pl/piastow/'
    }
  ]

  return (
    <section className="platforms">
      <div className="platforms-container">
        <h2>Zamów online</h2>
        
        <div className="platforms-grid">
          {platforms.map((platform, index) => (
            <div key={index} className="platform-card">
              <div className="platform-icon">{platform.icon}</div>
              <h3>{platform.name}</h3>
              <a href={platform.url} target="_blank" rel="noopener noreferrer" className="platform-order-btn">
                Zamów online
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Platforms
