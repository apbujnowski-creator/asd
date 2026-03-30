import React, { useState, useEffect } from 'react'
import '../styles/Contact.css'

function Contact() {
  const [contactInfo, setContactInfo] = useState({
    hours: 'Codziennie 10:00 - 21:00',
    address: 'V Poprzeczna 604-611, 604-611 Warszawa-Anin',
    phone1: '22 812 65 69',
    phone2: '502 100 057',
    email: 'gospoda@do-syta.pl',
    bankAccount: 'CREDIT AGRICOLE 09 1940 1076 3161 3941 0000 0000'
  })

  useEffect(() => {
    // Pobierz dane z localStorage
    const siteData = localStorage.getItem('siteData')
    if (siteData) {
      const data = JSON.parse(siteData)
      setContactInfo(prev => ({
        ...prev,
        hours: data.hours || prev.hours,
        address: data.address || prev.address,
        phone1: data.phone1 || prev.phone1,
        phone2: data.phone2 || prev.phone2,
        email: data.email || prev.email,
        bankAccount: data.bankAccount || prev.bankAccount
      }))
    }
  }, [])
  return (
    <section className="contact" id="kontakt">
      <div className="contact-container">
        <h2>Dane kontaktowe</h2>
        
        <div className="contact-info">
          <div className="contact-item">
            <h3>🕐 Godziny otwarcia</h3>
            <p>{contactInfo.hours}</p>
          </div>
          
          <div className="contact-item">
            <h3>📍 Adres</h3>
            <p>{contactInfo.address}</p>
          </div>
          
          <div className="contact-item">
            <h3>📞 Telefon</h3>
            <p>
              <a href={`tel:${contactInfo.phone1.replace(/\s/g, '-')}`}>{contactInfo.phone1}</a><br/>
              <a href={`tel:${contactInfo.phone2.replace(/\s/g, '-')}`}>{contactInfo.phone2}</a>
            </p>
          </div>
          
          <div className="contact-item">
            <h3>✉️ Email</h3>
            <p>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </p>
          </div>
          
          <div className="contact-item">
            <h3>🏦 Numer konta</h3>
            <p>{contactInfo.bankAccount}</p>
          </div>
          
          <div className="contact-item">
            <h3>📱 Śledź nas</h3>
            <a href="https://www.facebook.com/Gospoda-Do-Syta-205122886201142/" target="_blank" rel="noopener noreferrer" className="social-btn">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
