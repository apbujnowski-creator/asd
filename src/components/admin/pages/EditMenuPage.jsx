import React, { useState } from 'react'
import { addMenuItem, updateMenuItem, deleteMenuItem } from '../../../services/firebase'
import '../../../styles/AdminPages.css'

function EditMenuPage({ menuItems, onRefresh }) {
  const [items, setItems] = useState(menuItems || [])
  const [newItem, setNewItem] = useState({ name: '', price: '', category: 'przystawki' })
  const [saving, setSaving] = useState(false)

  const categories = ['przystawki', 'salaty', 'zupy', 'glowne', 'ryby', 'desery']

  const handleAddItem = async () => {
    if (!newItem.name || !newItem.price) {
      alert('⚠️ Uzupełnij wszystkie pola!')
      return
    }

    setSaving(true)
    try {
      await addMenuItem({ 
        ...newItem, 
        price: parseFloat(newItem.price),
        category: newItem.category 
      })
      setNewItem({ name: '', price: '', category: 'przystawki' })
      alert('✅ Danie dodane!')
      onRefresh()
    } catch (error) {
      alert('❌ Błąd: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleRemoveItem = async (id) => {
    if (!window.confirm('Usunąć to danie?')) return
    
    setSaving(true)
    try {
      await deleteMenuItem(id)
      alert('✅ Danie usunięte!')
      onRefresh()
    } catch (error) {
      alert('❌ Błąd: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="edit-page">
      <h2>🍽️ Edytuj Menu</h2>

      <div className="edit-form">
        <h3>➕ Dodaj nowe danie</h3>

        <div className="form-row">
          <input
            type="text"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            placeholder="Nazwa dania"
            className="input-full"
            disabled={saving}
          />
        </div>

        <div className="form-row">
          <input
            type="number"
            value={newItem.price}
            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
            placeholder="Cena"
            step="0.01"
            disabled={saving}
          />

          <select
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            disabled={saving}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <button 
            onClick={handleAddItem} 
            className="btn-add"
            disabled={saving}
          >
            {saving ? '⏳' : '➕'} Dodaj
          </button>
        </div>
      </div>

      <div className="items-list">
        <h3>📋 Aktualne dania ({items.length})</h3>

        {items.length === 0 ? (
          <p className="empty-state">Brak dań. Dodaj pierwsze!</p>
        ) : (
          <div className="items-table">
            <div className="table-header">
              <div className="col-name">Danie</div>
              <div className="col-price">Cena</div>
              <div className="col-category">Kategoria</div>
              <div className="col-action">Akcja</div>
            </div>

            {items.map((item) => (
              <div key={item.id} className="table-row">
                <div className="col-name">{item.name}</div>
                <div className="col-price">{typeof item.price === 'number' ? item.price.toFixed(2) : item.price} zł</div>
                <div className="col-category">{item.category}</div>
                <div className="col-action">
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="btn-delete"
                    disabled={saving}
                  >
                    🗑️ Usuń
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="info-box" style={{marginTop: '20px'}}>
        <p>💾 Zmiany są automatycznie zapisywane w Firebase</p>
      </div>
    </div>
  )
}

export default EditMenuPage
