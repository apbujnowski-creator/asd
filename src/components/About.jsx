import React from 'react'
import '../styles/About.css'

function About() {
  return (
    <section className="about" id="o-nas">
      <div className="about-container">
        <h2>O nas</h2>
        
        <div className="about-content">
          <div className="about-image">
            <img src="/images/placeholder.jpg" alt="Gospoda Do Syta" />
          </div>
          
          <div className="about-text">
            <p>
              Historia naszego lokalu sięga roku 1957. Wtedy to powstało miejsce, w którym w miłej atmosferze Goście mogli oddawać się rozkoszom podniebienia, smakując potrawy tradycyjnej kuchni staropolskiej.
            </p>
            
            <p>
              Dzisiejsza formuła naszego lokalu jest efektem wieloletnich doświadczeń w prowadzeniu rodzinnego przedsięwzięcia oraz starań, by zachować pierwotny klimat i ocalić jego niepowtarzalną atmosferę.
            </p>
            
            <p>
              Dziś możemy się pochwalić restauracją, która w rękach naszej rodziny pozostaje od blisko pół wieku, restauracją, która bezsprzecznie posiada indywidualny charakter, prezentując również najwyższy standard i spełniając wszelkie wymogi stawiane przez Gości pragnących miło spędzić czas.
            </p>
            
            <p>
              Dbamy o to, by produkty z których przygotowujemy nasze potrawy były świeże, pochodziły od sprawdzonych, wiarygodnych dostawców i spełniały wszelkie kryteria, zarówno pod względem walorów smakowych, jak i obowiązujących norm żywieniowych.
            </p>
            
            <p>
              Dużą uwagę przykładamy do tego, by Goście czuli się swobodnie i komfortowo we wnętrzach naszej gospody. Dlatego dużo starań włożyliśmy w wystrój gospody, mając na uwadze samopoczucie biesiadników i w trosce o zachowanie specyficznego charakteru pomieszczeń, adekwatnego do kolorytu serwowanych przez nas tradycyjnych polskich dań.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
