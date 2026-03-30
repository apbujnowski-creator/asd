import React, { useState, useEffect } from 'react'
import '../styles/Menu.css'

function Menu() {
  const [expandedCategory, setExpandedCategory] = useState('przystawki')
  const [menuItems, setMenuItems] = useState([])

  useEffect(() => {
    // Pobierz dane z localStorage
    const siteData = localStorage.getItem('siteData')
    if (siteData) {
      const data = JSON.parse(siteData)
      if (data.menuItems && data.menuItems.length > 0) {
        setMenuItems(data.menuItems)
        return
      }
    }

    // Domyślne dane jeśli localStorage jest pusty
    setMenuItems([
      { name: 'Smalec domowy z ogórkiem kiszonym i pieczywem', price: 28.00, category: 'przystawki' },
      { name: 'Śledź w śmietanie z jabłkiem', price: 24.00, category: 'przystawki' },
      { name: 'Śledź w oleju z cebulką', price: 24.00, category: 'przystawki' },
      { name: 'Sałatka z grillowaną piersią kurczaka, granatem, serem blue, świeżym pomidorem oraz dipem balsamicznym', price: 34.00, category: 'salaty' },
      { name: 'Sałatka z grillowaną piersią kurczaka, grillowanym ananasem, serem brie, świeżym pomidorem oraz dipem miodowo-musztardowym', price: 34.00, category: 'salaty' },
      { name: 'Sałatka grecka z pomidorami, papryką, oliwkami, czerwoną cebulą, serem feta oraz oregano', price: 32.00, category: 'salaty' },
    ])
  }, [])

  // Grupuj dania po kategoriach
  const categories = {
    przystawki: {
      name: 'Przystawki zimne',
      icon: '🍤',
      items: menuItems.filter(item => item.category === 'przystawki')
    },
    salaty: {
      name: 'Sałaty',
      icon: '🥗',
      items: menuItems.filter(item => item.category === 'salaty')
    },
    zupy: {
      name: 'Zupy',
      icon: '🍲',
      items: menuItems.filter(item => item.category === 'zupy')
    },
    glowne: {
      name: 'Dania główne',
      icon: '🍖',
      items: menuItems.filter(item => item.category === 'glowne')
    },
    ryby: {
      name: 'Ryby',
      icon: '🐟',
      items: menuItems.filter(item => item.category === 'ryby')
    },
    desery: {
      name: 'Desery',
      icon: '🍰',
      items: menuItems.filter(item => item.category === 'desery')
    },
  }

  const categoryOrder = ['przystawki', 'salaty', 'zupy', 'glowne', 'ryby', 'desery']

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>🍽️ Nasze Menu</h1>
        <p>Tradycyjna polska kuchnia przygotowana z najlepszych składników</p>
      </div>

      <div className="menu-container">
        <div className="menu-categories">
          {categoryOrder.map(key => (
            <button
              key={key}
              className={`category-btn ${expandedCategory === key ? 'active' : ''}`}
              onClick={() => setExpandedCategory(key)}
            >
              <span className="category-icon">{categories[key].icon}</span>
              <span>{categories[key].name}</span>
            </button>
          ))}
        </div>

        <div className="menu-items">
          <div className="category-section">
            <h2>{categories[expandedCategory].icon} {categories[expandedCategory].name}</h2>
            <div className="items-list">
              {categories[expandedCategory].items.map((item, index) => (
                <div key={index} className="menu-item">
                  <div className="item-info">
                    <h3>{item.name}</h3>
                  </div>
                  <div className="item-price">{item.price.toFixed(2)} zł</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="menu-footer-info">
        <div className="info-box">
          <h3>📥 Pobranie menu PDF</h3>
          <p>Sprawdź nasze pełne menu w wersji PDF</p>
          <a href="https://www.do-syta.pl/wp-content/uploads/2025/03/Menu-Gospoda-02.2025.pdf" target="_blank" rel="noopener noreferrer" className="pdf-btn">Pobierz Menu PL</a>
        </div>
      </div>
    </div>
  )
}

export default Menu
