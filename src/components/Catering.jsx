import React, { useState, useEffect } from 'react'
import '../styles/Catering.css'

function Catering() {
  const [selectedCategory, setSelectedCategory] = useState('salads')
  const [cateringServices, setCateringServices] = useState([])

  useEffect(() => {
    // Pobierz dane z localStorage
    const siteData = localStorage.getItem('siteData')
    if (siteData) {
      const data = JSON.parse(siteData)
      if (data.cateringServices && data.cateringServices.length > 0) {
        setCateringServices(data.cateringServices)
        return
      }
    }

    // Domyślne usługi
    setCateringServices(['Wesela', 'Imprezy', 'Catering', 'Wieczory firmowe'])
  }, [])

  const cateringMenu = {
    salads: {
      name: 'Sałaty',
      icon: '🥗',
      items: [
        { name: 'Sałatka grecka z sosem winegret', price: '70 zł/kg' },
        { name: 'Sałatka z marynowanymi burakami, serem kozim, pestkami słonecznika i dipem balsamicznym', price: '80 zł/kg' },
        { name: 'Sałatka z rukolą, gruszką, serem pleśniowym i orzechami', price: '85 zł/kg' },
        { name: 'Sałatka z grillowaną piersią kurczaka, serem pleśniowym, granatem i dipem balsamicznym', price: '85 zł/kg' }
      ]
    },
    fish: {
      name: 'Przystawki rybne',
      icon: '🐟',
      items: [
        { name: 'Śledź w oleju', price: '16 zł/porcja' },
        { name: 'Śledź w śmietanie', price: '16 zł/porcja' },
        { name: 'Karp w galarecie', price: '16 zł/porcja' },
        { name: 'Łosoś w galarecie', price: '22 zł/porcja' },
        { name: 'Roladki z wędzonego łososia z musem jajeczno-chrzanowym', price: '20 zł/porcja' }
      ]
    },
    starters: {
      name: 'Zakąski zimne',
      icon: '🍖',
      items: [
        { name: 'Schab po warszawsku faszerowany musem jajeczno-chrzanowym', price: '18 zł/porcja' },
        { name: 'Indyk w maladze', price: '18 zł/porcja' },
        { name: 'Befsztyk tatarski z polędwicy wołowej', price: '35 zł/porcja' },
        { name: 'Nóżki wieprzowe w galarecie', price: '16 zł/porcja' },
        { name: 'Roladki z szynki faszerowane pastą jajeczną, suszonymi pomidorami i ogórkiem', price: '16 zł/porcja' }
      ]
    },
    boards: {
      name: 'Deski',
      icon: '🍽️',
      items: [
        { name: 'Deska swojskich mięs pieczonych (cielęcina, boczek, schab ze śliwką, karkówka)', price: '150 zł' },
        { name: 'Deska serów wysokogatunkowych', price: '150 zł' }
      ]
    },
    hotOvers: {
      name: 'Przekąski koktajlowe gorące',
      icon: '🔥',
      items: [
        { name: 'Boeuf strogonoff', price: '26 zł' },
        { name: 'Śliwka w boczku', price: '4,50 zł' },
        { name: 'Mini hot dog', price: '7 zł' },
        { name: 'Tiftele (kulki mięsne z dodatkiem ziół)', price: '4,50 zł' },
        { name: 'Kanapki dekoracyjne (różne rodzaje)', price: '6 zł' }
      ]
    },
    mains: {
      name: 'Dania główne',
      icon: '🍲',
      items: [
        { name: 'Pieczone polędwiczki wieprzowe z sosem podgrzybkowym, kopytkami i surówką', price: '50 zł/porcja' },
        { name: 'Zraz wołowy w sosie grzybowym, kluski śląskie, buraczki', price: '52 zł/porcja' },
        { name: 'Bitka wołowa w sosie własnym, kasza gryczana, buraczki', price: '48 zł/porcja' },
        { name: '½ pieczonej kaczki z jabłkami, żurawiną i ziemniakami', price: '65 zł/porcja' }
      ]
    }
  }

  const categoryKeys = Object.keys(cateringMenu)

  return (
    <div className="catering-page">
      <div className="catering-header">
        <h1>📦 Catering</h1>
        <p>Profesjonalne usługi cateringowe dla każdej okazji</p>
      </div>

      <div className="catering-intro">
        <p>
          Zachęcamy do skorzystania z oferty cateringowej Gospody do Syta! Nasze propozycje to eleganckie 
          i nietypowe pomysły na oprawę imprez, które wyróżnią każdą uroczystość.
        </p>
        <p>
          Specjalizujemy się w tradycyjnej kuchni polskiej, serwując dania, które są pełne smaku, aromatu i historii.
        </p>
        <p className="companies-text">
          <strong>Z dumą organizowaliśmy bankiety dla:</strong> IBM, Frito Lay, Siemens, Polskie Radio, Filmar, Nokia, BMW, Ford, Muzeum Narodowe w Warszawie
        </p>
      </div>

      <div className="catering-container">
        <div className="catering-categories">
          {categoryKeys.map(key => (
            <button
              key={key}
              className={`catering-category-btn ${selectedCategory === key ? 'active' : ''}`}
              onClick={() => setSelectedCategory(key)}
            >
              <span className="cat-icon">{cateringMenu[key].icon}</span>
              <span className="cat-name">{cateringMenu[key].name}</span>
            </button>
          ))}
        </div>

        <div className="catering-items">
          <h2>{cateringMenu[selectedCategory].icon} {cateringMenu[selectedCategory].name}</h2>
          <div className="items-grid">
            {cateringMenu[selectedCategory].items.map((item, index) => (
              <div key={index} className="catering-item">
                <h4>{item.name}</h4>
                <p className="catering-price">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="catering-services">
        <h2>🎉 Zajmujemy się organizowaniem:</h2>
        <div className="services-grid">
          <div className="service-card">
            <span>💒</span>
            <h3>Wesela</h3>
          </div>
          <div className="service-card">
            <span>🎂</span>
            <h3>Przyjęcia okolicznościowe</h3>
          </div>
          <div className="service-card">
            <span>💼</span>
            <h3>Bankiety</h3>
          </div>
          <div className="service-card">
            <span>🎬</span>
            <h3>Premierey</h3>
          </div>
          <div className="service-card">
            <span>🧺</span>
            <h3>Pikniki</h3>
          </div>
          <div className="service-card">
            <span>🎵</span>
            <h3>I wiele innych</h3>
          </div>
        </div>
      </div>

      <div className="catering-cta">
        <h3>Zainteresowany naszą ofertą?</h3>
        <p>Skontaktuj się z nami, aby poznać pełne możliwości i zamówić catering</p>
        <div className="cta-buttons">
          <a href="tel:22-812-65-69" className="btn-primary">📞 Zadzwoń: 22 812 65 69</a>
          <a href="tel:502-100-057" className="btn-primary">📱 502 100 057</a>
          <a href="mailto:gospoda@do-syta.pl" className="btn-secondary">✉️ Email</a>
        </div>
      </div>
    </div>
  )
}

export default Catering
