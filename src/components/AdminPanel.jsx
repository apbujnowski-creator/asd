import React, { useState, useEffect } from 'react'
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import '../styles/AdminPanel.css'

function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [adminData, setAdminData] = useState(null)

  useEffect(() => {
    const savedLogin = localStorage.getItem('adminLoggedIn')
    if (savedLogin) {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = (success) => {
    if (success) {
      setIsLoggedIn(true)
      localStorage.setItem('adminLoggedIn', 'true')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    localStorage.removeItem('adminLoggedIn')
  }

  if (!isLoggedIn) {
    return <AdminLogin onLogin={handleLogin} />
  }

  return (
    <div className="admin-panel">
      <AdminDashboard onLogout={handleLogout} />
    </div>
  )
}

export default AdminPanel
