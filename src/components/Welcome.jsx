import React from 'react'
import '../styles/Welcome.css'

function Welcome() {
  return (
    <section className="welcome">
      <div className="welcome-container">
        <h2>Drodzy goście!</h2>
        <p className="main-text">Zapraszamy do skorzystania z naszej oferty w lokalu, dostawie lub na wynos</p>
        
        <p className="platforms-intro">Dodatkowo nasze dania można zamówić za pomocą portali:</p>
        
        <div className="platforms-list">
          <a href="https://pyszne.pl/do-syta-gospoda-warszawa" target="_blank" rel="noopener noreferrer" className="platform-link">
            Pyszne.pl
          </a>
          <a href="https://www.ubereats.com/pl/warsaw/food-delivery/gospoda-do-syta/dZo-0kbxTc-XFNgIaL0b2w" target="_blank" rel="noopener noreferrer" className="platform-link">
            Uber Eats
          </a>
          <a href="https://food.bolt.eu/pl-PL/307-warsaw/p/56452-gospoda-do-syta" target="_blank" rel="noopener noreferrer" className="platform-link">
            Bolt Food
          </a>
          <a href="https://glovoapp.com/pl/pl/piastow/" target="_blank" rel="noopener noreferrer" className="platform-link">
            Glovo
          </a>
        </div>
        
        <p className="or-text">lub telefonicznie:</p>
        <a href="tel:22-812-65-69" className="phone-link">📞 22 812 65 69</a>
      </div>
    </section>
  )
}

export default Welcome
