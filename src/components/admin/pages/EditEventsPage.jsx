import React, { useState } from 'react'
import '../../../styles/AdminPages.css'

function EditEventsPage({ siteData, saveData }) {
  const [eventMenus, setEventMenus] = useState(siteData?.eventMenus || [
    {
      name: 'Menu I',
      price: '240 zł',
      description: 'Podstawowy pakiet'
    }
  ])
  const [editIdx, setEditIdx] = useState(null)

  const handleEdit = (idx) => {
    setEditIdx(idx)
  }

  const handleSaveEdit = (idx, updatedMenu) => {
    const updated = [...eventMenus]
    updated[idx] = updatedMenu
    setEventMenus(updated)
    setEditIdx(null)
  }

  const handleAddMenu = () => {
    setEventMenus([...eventMenus, {
      name: `Menu ${eventMenus.length + 1}`,
      price: '300 zł',
      description: 'Nowy pakiet'
    }])
  }

  const handleRemove = (idx) => {
    setEventMenus(eventMenus.filter((_, i) => i !== idx))
  }

  const handleSave = () => {
    saveData({ eventMenus })
    alert('✅ Pakiety imprez zaktualizowane!')
  }

  return (
    <div className="edit-page">
      <h2>🎉 Edytuj Imprezy Okolicznościowe</h2>

      <button onClick={handleAddMenu} className="btn-add-day">➕ Dodaj nowy pakiet</button>

      <div className="event-menus">
        {eventMenus.map((menu, idx) => (
          <EventMenuCard
            key={idx}
            menu={menu}
            index={idx}
            isEditing={editIdx === idx}
            onEdit={() => handleEdit(idx)}
            onSave={(updated) => handleSaveEdit(idx, updated)}
            onCancel={() => setEditIdx(null)}
            onRemove={() => handleRemove(idx)}
          />
        ))}
      </div>

      <button onClick={handleSave} className="btn-save">💾 Zapisz pakiety</button>
    </div>
  )
}

function EventMenuCard({ menu, index, isEditing, onEdit, onSave, onCancel, onRemove }) {
  const [editData, setEditData] = React.useState(menu)

  if (isEditing) {
    return (
      <div className="event-menu-card editing">
        <input
          type="text"
          value={editData.name}
          onChange={(e) => setEditData({ ...editData, name: e.target.value })}
          placeholder="Nazwa pakietu"
        />
        <input
          type="text"
          value={editData.price}
          onChange={(e) => setEditData({ ...editData, price: e.target.value })}
          placeholder="Cena"
        />
        <textarea
          value={editData.description}
          onChange={(e) => setEditData({ ...editData, description: e.target.value })}
          placeholder="Opis"
          rows="4"
        />
        <div className="form-buttons">
          <button onClick={() => onSave(editData)} className="btn-save-small">✅ Zapisz</button>
          <button onClick={onCancel} className="btn-cancel">❌ Anuluj</button>
        </div>
      </div>
    )
  }

  return (
    <div className="event-menu-card">
      <h3>{menu.name}</h3>
      <p className="price">{menu.price}</p>
      <p>{menu.description}</p>
      <div className="card-actions">
        <button onClick={onEdit} className="btn-edit">✏️ Edytuj</button>
        <button onClick={onRemove} className="btn-delete-small">🗑️ Usuń</button>
      </div>
    </div>
  )
}

export default EditEventsPage
