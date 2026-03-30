import React, { useState, useEffect } from 'react'
import '../styles/Lunch.css'

function Lunch() {
  const [lunchSchedule, setLunchSchedule] = useState([])

  useEffect(() => {
    // Pobierz dane z localStorage
    const siteData = localStorage.getItem('siteData')
    if (siteData) {
      const data = JSON.parse(siteData)
      if (data.lunchSchedule && data.lunchSchedule.length > 0) {
        setLunchSchedule(data.lunchSchedule)
        return
      }
    }

    // Domyślne dane
    setLunchSchedule([
      {
        day: 'Poniedziałek',
        weekRange: '30.03 - 03.04',
        soup: 'Jarzynowa',
        main: 'Potrawka z kurczaka w sosie śmietanowo-pietruszkowym, ryż, marchewka z groszkiem'
      },
      {
        day: 'Wtorek',
        weekRange: '30.03 - 03.04',
        soup: 'Hawajska z ryżem ananasem i kurczakiem',
        main: 'Naleśniki po meksykańsku z wieprzowiną zapiekane z serem oraz ostrym sosem pomidorowym'
      },
      {
        day: 'Środa',
        weekRange: '30.03 - 03.04',
        soup: 'Zalewajka',
        main: 'Skrzydełka pieczone w sosie miodowo-musztardowym, ziemniaki, biała kapusta'
      },
      {
        day: 'Czwartek',
        weekRange: '30.03 - 03.04',
        soup: 'Krem z pomidorów z bazylią i śmietaną',
        main: 'Schab pieczony w sosie majerankowym z kaszą gryczaną oraz kiszonym ogórkiem'
      },
      {
        day: 'Piątek',
        weekRange: '30.03 - 03.04',
        soup: 'Żurek',
        main: 'Ryba na parze z warzywami sezonowymi, ziemniaki, cytryna'
      }
    ])
  }, [])

  return (
    <div className="lunch-page">
      <div className="lunch-header">
        <h1>🌅 Lunch</h1>
        <p>Specjalna oferta lunchowa od poniedziałku do piątku</p>
      </div>

      <div className="lunch-info-banner">
        <div className="info-item">
          <span className="info-icon">⏰</span>
          <div>
            <strong>Godziny</strong>
            <p>12:00 - 16:00</p>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">💰</span>
          <div>
            <strong>Cena zestawu</strong>
            <p>32 zł (zupa + danie główne)</p>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">🚚</span>
          <div>
            <strong>Dostawa</strong>
            <p>8 zł (minimum 70 zł zamówienia)</p>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">📦</span>
          <div>
            <strong>Opakowanie</strong>
            <p>1 zł (jednorazowe)</p>
          </div>
        </div>
      </div>

      <div className="lunch-container">
        <h2>📋 Oferta bieżącego tygodnia</h2>
        <div className="lunch-schedule">
          {lunchSchedule.map((day, index) => (
            <div key={index} className="lunch-day-card">
              <div className="day-header">
                <h3>{day.day}</h3>
                <span className="week-range">{day.weekRange}</span>
              </div>
              <div className="day-content">
                <div className="lunch-item">
                  <strong>🍲 Zupa:</strong>
                  <p>{day.soup}</p>
                </div>
                <div className="lunch-item">
                  <strong>🍽️ Danie główne:</strong>
                  <p>{day.main}</p>
                </div>
              </div>
              <div className="day-footer">
                <span className="price">32 zł</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lunch-notes">
        <h3>ℹ️ Ważne informacje</h3>
        <ul>
          <li>✓ Oferta dostępna <strong>od poniedziałku do piątku</strong> w godzinach 12:00 - 16:00</li>
          <li>✓ Tylko w <strong>dostawie lub na wynos</strong></li>
          <li>✓ Minimalna wartość zamówienia z dostawą: <strong>70 zł</strong></li>
          <li>✓ Płatności: <strong>karta, gotówka, BLIK</strong></li>
          <li>✓ Możliwość <strong>bezpłatnej wymiany</strong> zupy oraz dania głównego wyłącznie na: 
            <ul>
              <li>- Pomidorową z ryżem lub makaronem</li>
              <li>- Naleśniki z serem lub jabłkiem z sosem waniliowym</li>
            </ul>
          </li>
          <li>✓ Każda inna wymiana dodatków: <strong>+7 zł</strong></li>
        </ul>
      </div>

      <div className="lunch-cta">
        <h3>Czy jesteś zainteresowany?</h3>
        <p>Zamów lunch na wynos lub dostawę!</p>
        <div className="cta-buttons">
          <a href="tel:22-812-65-69" className="btn-primary">📞 Zadzwoń: 22 812 65 69</a>
          <a href="https://pyszne.pl/do-syta-gospoda-warszawa" target="_blank" rel="noopener noreferrer" className="btn-secondary">Zamów przez Pyszne.pl</a>
        </div>
      </div>
    </div>
  )
}

export default Lunch
