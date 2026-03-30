import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import About from './components/About'
import Offer from './components/Offer'
import Platforms from './components/Platforms'
import Contact from './components/Contact'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import Menu from './components/Menu'
import Lunch from './components/Lunch'
import Catering from './components/Catering'
import Events from './components/Events'
import AdminPanel from './components/AdminPanel'
import './styles/App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isAdminMode, setIsAdminMode] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  // Keyboard shortcut: Ctrl+Shift+A to toggle admin panel
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault()
        setIsAdminMode(!isAdminMode)
      }
    }
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isAdminMode])

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    alert('Dzięki za wiadomość! Odpowiemy najszybciej jak to możliwe.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  const navigateTo = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  // Show admin panel
  if (isAdminMode) {
    return <AdminPanel onLogout={() => setIsAdminMode(false)} />
  }

  if (currentPage === 'menu') return <><Header currentPage={currentPage} navigateTo={navigateTo} /><Menu /><AdminFloatingButton onAdminClick={() => setIsAdminMode(true)} /></>
  if (currentPage === 'lunch') return <><Header currentPage={currentPage} navigateTo={navigateTo} /><Lunch /><AdminFloatingButton onAdminClick={() => setIsAdminMode(true)} /></>
  if (currentPage === 'catering') return <><Header currentPage={currentPage} navigateTo={navigateTo} /><Catering /><AdminFloatingButton onAdminClick={() => setIsAdminMode(true)} /></>
  if (currentPage === 'events') return <><Header currentPage={currentPage} navigateTo={navigateTo} /><Events /><AdminFloatingButton onAdminClick={() => setIsAdminMode(true)} /></>

  return (
    <div className="App">
      <Header currentPage={currentPage} navigateTo={navigateTo} />
      <Hero navigateTo={navigateTo} />
      <Welcome />
      <About />
      <Offer navigateTo={navigateTo} />
      <Platforms />
      <Contact />
      <ContactForm formData={formData} onFormChange={handleFormChange} onFormSubmit={handleFormSubmit} />
      <Footer navigateTo={navigateTo} />
      <AdminFloatingButton onAdminClick={() => setIsAdminMode(true)} />
    </div>
  )
}

// Floating admin button (hidden, only visible on hover or with keyboard shortcut)
function AdminFloatingButton({ onAdminClick }) {
  return (
    <div className="admin-floating-btn" onClick={onAdminClick} title="Kliknij aby wejść do panelu admina (Ctrl+Shift+A)">
      🔐
    </div>
  )
}

export default App
