import React from 'react'
import '../styles/ContactForm.css'

function ContactForm({ formData, onFormChange, onFormSubmit }) {
  return (
    <section className="contact-form-section">
      <div className="form-container">
        <h2>Napisz do nas</h2>
        
        <form onSubmit={onFormSubmit} className="contact-form">
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Imię i nazwisko"
              value={formData.name}
              onChange={onFormChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Adres e-mail"
              value={formData.email}
              onChange={onFormChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="text"
              name="subject"
              placeholder="Temat"
              value={formData.subject}
              onChange={onFormChange}
              required
            />
          </div>
          
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Treść wiadomości"
              rows="5"
              value={formData.message}
              onChange={onFormChange}
              required
            ></textarea>
          </div>
          
          <button type="submit" className="submit-btn">Wyślij</button>
        </form>
      </div>
    </section>
  )
}

export default ContactForm
