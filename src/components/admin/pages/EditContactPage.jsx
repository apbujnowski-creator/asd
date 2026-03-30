import React, { useState } from 'react'
import '../../../styles/AdminPages.css'

function EditContactPage({ siteData, saveData }) {
  const [phone1, setPhone1] = useState(siteData?.phone1 || '22 812 65 69')
  const [phone2, setPhone2] = useState(siteData?.phone2 || '502 100 057')
  const [email, setEmail] = useState(siteData?.email || 'gospoda@do-syta.pl')
  const [address, setAddress] = useState(siteData?.address || 'V Poprzeczna 604-611, Warszawa-Anin')
  const [hours, setHours] = useState(siteData?.hours || 'Codziennie 10:00 - 21:00')
  const [bankAccount, setBankAccount] = useState(siteData?.bankAccount || 'CREDIT AGRICOLE 09 1940 1076 3161 3941 0000 0000')

  const handleSave = () => {
    saveData({
      phone1, phone2, email, address, hours, bankAccount
    })
    alert('✅ Dane kontaktowe zaktualizowane!')
  }

  return (
    <div className="edit-page">
      <h2>📞 Edytuj Dane Kontaktowe</h2>

      <div className="edit-form">
        <div className="form-group">
          <label>📞 Telefon 1:</label>
          <input
            type="tel"
            value={phone1}
            onChange={(e) => setPhone1(e.target.value)}
            placeholder="Telefon główny"
          />
        </div>

        <div className="form-group">
          <label>📞 Telefon 2:</label>
          <input
            type="tel"
            value={phone2}
            onChange={(e) => setPhone2(e.target.value)}
            placeholder="Telefon dodatkowy"
          />
        </div>

        <div className="form-group">
          <label>📧 Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
        </div>

        <div className="form-group">
          <label>📍 Adres:</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Pełny adres"
          />
        </div>

        <div className="form-group">
          <label>🕐 Godziny otwarcia:</label>
          <input
            type="text"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            placeholder="Np. Codziennie 10:00 - 21:00"
          />
        </div>

        <div className="form-group">
          <label>🏦 Konto bankowe:</label>
          <input
            type="text"
            value={bankAccount}
            onChange={(e) => setBankAccount(e.target.value)}
            placeholder="Numer konta"
          />
        </div>

        <button onClick={handleSave} className="btn-save">💾 Zapisz kontakt</button>
      </div>

      <div className="preview-box">
        <h3>📱 Podgląd:</h3>
        <div className="contact-preview">
          <p><strong>Tel:</strong> {phone1}</p>
          <p><strong>Tel:</strong> {phone2}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Adres:</strong> {address}</p>
          <p><strong>Godziny:</strong> {hours}</p>
        </div>
      </div>
    </div>
  )
}

export default EditContactPage
