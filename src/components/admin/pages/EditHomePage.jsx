import React from 'react'
import '../../../styles/AdminPages.css'

function EditHomePage() {
  return (
    <div className="edit-page">
      <h2>🏠 Strona Główna</h2>
      
      <div className="info-box">
        <p>Ta strona jest edytowana w edytorze kodu: <code>src/components/Hero.jsx</code></p>
        <p style={{marginTop: '10px'}}>Aby zmienić tytuł i podtytuł:</p>
        <ol>
          <li>Otwórz: <code>src/components/Hero.jsx</code></li>
          <li>Zmień tekst h1 i p</li>
          <li>Uruchom: <code>npm run build</code></li>
          <li>Wyślij na serwer</li>
        </ol>
      </div>
    </div>
  )
}

export default EditHomePage
