import React, { useState, useEffect } from 'react'
import EditMenuPage from './pages/EditMenuPage'
import EditLunchPage from './pages/EditLunchPage'
import EditCateringPage from './pages/EditCateringPage'
import EditEventsPage from './pages/EditEventsPage'
import EditContactPage from './pages/EditContactPage'
import EditHomePage from './pages/EditHomePage'
import ManagePages from './pages/ManagePages'
import { 
  getMenuItems, 
  getLunchSchedule, 
  getCateringServices, 
  getEventMenus,
  getContactInfo,
  getCustomPages
} from '../../services/firebase'
import '../../styles/AdminDashboard.css'

function AdminDashboard({ onLogout }) {
  const [currentPage, setCurrentPage] = useState('home')
  const [menuItems, setMenuItems] = useState([])
  const [lunchData, setLunchData] = useState(null)
  const [cateringData, setCateringData] = useState(null)
  const [eventsData, setEventsData] = useState(null)
  const [contactData, setContactData] = useState(null)
  const [pagesData, setPagesData] = useState([])
  const [loading, setLoading] = useState(true)

  // Załaduj dane z Firebase na starcie
  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      const [menu, lunch, catering, events, contact, pages] = await Promise.all([
        getMenuItems(),
        getLunchSchedule(),
        getCateringServices(),
        getEventMenus(),
        getContactInfo(),
        getCustomPages()
      ])
      
      setMenuItems(menu || [])
      setLunchData(lunch || [])
      setCateringData(catering || [])
      setEventsData(events || [])
      setContactData(contact || {})
      setPagesData(pages || [])
    } catch (error) {
      console.error("❌ Błąd ładowania danych:", error)
      alert("⚠️ Nie udało się załadować danych z Firebase\n\nSprawdź czy skonfigurowałeś klucze w src/services/firebase.js")
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    loadAllData()
  }

  const menuItems_nav = [
    { id: 'home', label: '🏠 Strona główna', icon: '🏠' },
    { id: 'menu', label: '🍽️ Menu', icon: '🍽️' },
    { id: 'lunch', label: '🌅 Lunch', icon: '🌅' },
    { id: 'catering', label: '📦 Catering', icon: '📦' },
    { id: 'events', label: '🎉 Imprezy', icon: '🎉' },
    { id: 'contact', label: '📞 Kontakt', icon: '📞' },
    { id: 'pages', label: '📄 Zarządzaj podstronami', icon: '📄' },
  ]

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1>⏳ Ładowanie...</h1>
        </div>
        <div className="loading-spinner">
          <p>Łączę się z Firebase...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>📊 Panel Administratora</h1>
        <div className="header-actions">
          <button onClick={handleRefresh} className="btn-refresh">🔄 Odśwież</button>
          <button onClick={onLogout} className="btn-logout">Wyloguj</button>
        </div>
      </div>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            {menuItems_nav.map(item => (
              <button
                key={item.id}
                className={`nav-btn ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => setCurrentPage(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="admin-content">
          {currentPage === 'home' && <EditHomePage />}
          {currentPage === 'menu' && <EditMenuPage menuItems={menuItems} onRefresh={handleRefresh} />}
          {currentPage === 'lunch' && <EditLunchPage lunchData={lunchData} onRefresh={handleRefresh} />}
          {currentPage === 'catering' && <EditCateringPage cateringData={cateringData} onRefresh={handleRefresh} />}
          {currentPage === 'events' && <EditEventsPage eventsData={eventsData} onRefresh={handleRefresh} />}
          {currentPage === 'contact' && <EditContactPage contactData={contactData} onRefresh={handleRefresh} />}
          {currentPage === 'pages' && <ManagePages pagesData={pagesData} onRefresh={handleRefresh} />}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
