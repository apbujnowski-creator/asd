import React, { useState } from 'react'
import '../../../styles/AdminPages.css'

function EditCateringPage({ siteData, saveData }) {
  const [description, setDescription] = useState(siteData?.cateringDescription || 'Zachęcamy do skorzystania z oferty cateringowej Gospody do Syta!')
  const [services, setServices] = useState(siteData?.cateringServices || ['Wesela', 'Imprezy', 'Catering'])
  const [newService, setNewService] = useState('')

  const handleAddService = () => {
    if (newService) {
      setServices([...services, newService])
      setNewService('')
    }
  }

  const handleRemoveService = (idx) => {
    setServices(services.filter((_, i) => i !== idx))
  }

  const handleSave = () => {
    saveData({
      cateringDescription: description,
      cateringServices: services
    })
    alert('✅ Catering zaktualizowany!')
  }

  return (
    <div className="edit-page">
      <h2>📦 Edytuj Catering</h2>

      <div className="edit-form">
        <div className="form-group">
          <label>Opis catering'u:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            placeholder="Opis oferty cateringowej"
          />
        </div>

        <h3>Rodzaje usług</h3>
        <div className="form-row">
          <input
            type="text"
            value={newService}
            onChange={(e) => setNewService(e.target.value)}
            placeholder="Nowa usługa"
            className="input-full"
          />
          <button onClick={handleAddService} className="btn-add">➕ Dodaj</button>
        </div>

        <div className="services-list">
          {services.map((service, idx) => (
            <div key={idx} className="service-item">
              <span>{service}</span>
              <button onClick={() => handleRemoveService(idx)} className="btn-delete-small">🗑️</button>
            </div>
          ))}
        </div>
      </div>

      <button onClick={handleSave} className="btn-save">💾 Zapisz catering</button>
    </div>
  )
}

export default EditCateringPage
