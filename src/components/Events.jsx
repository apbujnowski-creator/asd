import React, { useState, useEffect } from 'react'
import '../styles/Events.css'

function Events() {
  const [selectedMenu, setSelectedMenu] = useState(1)
  const [eventMenus, setEventMenus] = useState({})

  const eventTypes = [
    { icon: '💒', name: 'Śluby', description: 'Wesela kameralne' },
    { icon: '🎂', name: 'Imprezy', description: 'Urodziny i chrzciny' },
    { icon: '🙏', name: 'Komunia', description: 'Komunia święta' },
    { icon: '💼', name: 'Biznes', description: 'Spotkania biznesowe' }
  ]

  useEffect(() => {
    // Pobierz dane z localStorage
    const siteData = localStorage.getItem('siteData')
    if (siteData) {
      const data = JSON.parse(siteData)
      if (data.eventMenus && data.eventMenus.length > 0) {
        // Konwertuj array do object z numerami
        const menuObj = {}
        data.eventMenus.forEach((menu, idx) => {
          menuObj[idx + 1] = menu
        })
        setEventMenus(menuObj)
        return
      }
    }

    // Domyślne dane
    setEventMenus({
      1: {
        name: 'Menu okolicznościowe I',
        price: '240 zł netto + 10% serwisu'
      },
      2: {
        name: 'Menu okolicznościowe II',
        price: '260 zł netto + 10% serwisu'
      },
      3: {
        name: 'Menu okolicznościowe III',
        price: '290 zł netto + 10% serwisu'
      }
    })
  }, [])

  return (
    <div className="events-page">
      <div className="events-header">
        <h1>🎉 Imprezy Okolicznościowe</h1>
        <p>Niezapomniane cele dzięki naszej ofercie</p>
      </div>

      <div className="events-intro">
        <h2>Zapraszamy do skorzystania z naszej oferty!</h2>
        <p>
          Przygotujemy dla Państwa eleganckie i nietypowe pomysły na oprawę imprez, które wyróżnią każdą uroczystość.
        </p>
      </div>

      <div className="event-types">
        <h3>Możliwości organizacji:</h3>
        <div className="types-grid">
          {eventTypes.map((type, index) => (
            <div key={index} className="type-card">
              <span className="type-icon">{type.icon}</span>
              <h3>{type.name}</h3>
              <p>{type.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="event-menus">
        <h2>📋 Pakiety menu</h2>
        <div className="menu-selector">
          {[1, 2, 3].map(num => (
            <button
              key={num}
              className={`menu-btn ${selectedMenu === num ? 'active' : ''}`}
              onClick={() => setSelectedMenu(num)}
            >
              Menu {num}
            </button>
          ))}
        </div>

        <div className="selected-menu">
          <div className="menu-title">
            <h3>{eventMenus[selectedMenu].name}</h3>
            <p className="menu-price">{eventMenus[selectedMenu].price}</p>
          </div>

          <div className="menu-sections">
            {Object.entries(eventMenus[selectedMenu].sections).map(([category, items]) => (
              <div key={category} className="menu-section">
                <h4 className="section-title">
                  {category === 'przystawki' && '🍤 Przystawki'}
                  {category === 'zupy' && '🍲 Zupy'}
                  {category === 'glowne' && '🍖 Dania główne (do wyboru 2 spośród 4)'}
                  {category === 'desery' && '🍰 Na słodko'}
                </h4>
                <ul className="items-list">
                  {items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="menu-section">
              <h4 className="section-title">👶 Menu dla dzieci</h4>
              <ul className="items-list">
                <li>Rosół lub pomidorowa</li>
                <li>Panierowany filet z kurczaka, frytki, surówka z tartej marchewki</li>
              </ul>
            </div>

            <div className="menu-section">
              <h4 className="section-title">🥤 Napoje bez limitu</h4>
              <p className="napoje-text">
                Soki owocowe, domowa lemoniada cytrynowa, woda mineralna z cytryną i miętą, kawa, herbata
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="event-info">
        <h3>ℹ️ Warunki i informacje</h3>
        <ul className="info-list">
          <li>✓ <strong>Minimum 12 osób pełnopłatnych</strong> - menu realizujemy dla minimum 12 osób</li>
          <li>✓ <strong>Sezonowe warzywa i owoce</strong> - dopuszczamy drobne modyfikacje w zależności od dostępności</li>
          <li>✓ <strong>Różne diety</strong> - możliwość dostosowania dań pod różne wymagania żywieniowe</li>
          <li>✓ <strong>Potwierdzenie 7 dni wcześniej</strong> - ostateczna wersja menu powinna być potwierdzona</li>
          <li>✓ <strong>Alkohol i serwis</strong> - 10% dodatkowo płatny</li>
          <li>✓ <strong>Dzieci do lat 3</strong> - nie płacą nic</li>
          <li>✓ <strong>Dzieci do lat 6</strong> - połowę ceny</li>
          <li>✓ <strong>Pojemność sali</strong> - około 50 osób</li>
          <li>✓ <strong>Muzyka</strong> - możliwość przyniesienia płyty CD lub podłączenia urządzenia</li>
        </ul>
      </div>

      <div className="events-cta">
        <h3>Chcesz zorganizować niezapomnianą imprezę?</h3>
        <p>Skontaktuj się z nami, aby poznać szczegóły i złożyć rezerwację</p>
        <div className="cta-buttons">
          <a href="tel:22-812-65-69" className="btn-primary">📞 Zadzwoń: 22 812 65 69</a>
          <a href="tel:502-100-057" className="btn-primary">📱 502 100 057</a>
          <a href="mailto:gospoda@do-syta.pl" className="btn-secondary">✉️ Email</a>
        </div>
      </div>
    </div>
  )
}

export default Events
