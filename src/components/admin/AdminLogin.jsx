import React, { useState } from 'react'
import '../../styles/AdminLogin.css'

function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Domyślne hasło - ZMIEŃ NA SWOjE!
  const ADMIN_PASSWORD = 'do-syta-admin'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setError('')
      onLogin(true)
    } else {
      setError('Błędne hasło!')
      setPassword('')
    }
  }

  return (
    <div className="admin-login-container">
      <div className="login-box">
        <h1>🔐 Panel Administratora</h1>
        <p>Gospoda Do Syta</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Hasło administratora:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Wpisz hasło"
              autoFocus
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-login">
            Zaloguj się
          </button>
        </form>

        <div className="login-info">
          <p className="info-text">
            💡 Hasło: <code>{ADMIN_PASSWORD}</code>
          </p>
          <p className="info-desc">
            (Zmień hasło w pliku AdminLogin.jsx)
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
