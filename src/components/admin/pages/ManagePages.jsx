import React, { useState } from 'react'
import '../../../styles/AdminPages.css'

function ManagePages({ siteData, saveData }) {
  const [pages, setPages] = useState(siteData?.customPages || [])
  const [newPage, setNewPage] = useState({ title: '', slug: '', content: '' })
  const [editIdx, setEditIdx] = useState(null)

  const handleAddPage = () => {
    if (newPage.title && newPage.slug) {
      setPages([...pages, { ...newPage, id: Date.now() }])
      setNewPage({ title: '', slug: '', content: '' })
      alert('✅ Podstrona dodana!')
    } else {
      alert('⚠️ Uzupełnij tytuł i URL!')
    }
  }

  const handleRemovePage = (idx) => {
    setPages(pages.filter((_, i) => i !== idx))
  }

  const handleEditPage = (idx, updatedPage) => {
    const updated = [...pages]
    updated[idx] = updatedPage
    setPages(updated)
    setEditIdx(null)
  }

  const handleSave = () => {
    saveData({ customPages: pages })
    alert('✅ Podstrony zaktualizowane!')
  }

  const slugify = (text) => {
    return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
  }

  return (
    <div className="edit-page">
      <h2>📄 Zarządzaj podstronami</h2>

      <div className="edit-form">
        <h3>➕ Dodaj nową podstronę</h3>

        <div className="form-group">
          <label>Tytuł podstrony:</label>
          <input
            type="text"
            value={newPage.title}
            onChange={(e) => {
              setNewPage({ ...newPage, title: e.target.value, slug: slugify(e.target.value) })
            }}
            placeholder="Np. O nas, Galeria, Opinie"
          />
        </div>

        <div className="form-group">
          <label>URL (zostanie wygenerowany automatycznie):</label>
          <input
            type="text"
            value={newPage.slug}
            onChange={(e) => setNewPage({ ...newPage, slug: e.target.value })}
            placeholder="Np. o-nas"
            readOnly
            style={{ backgroundColor: '#f0f0f0' }}
          />
          <small>Dostępna na: /podstrona/{newPage.slug}</small>
        </div>

        <div className="form-group">
          <label>Zawartość (HTML dozwolony):</label>
          <textarea
            value={newPage.content}
            onChange={(e) => setNewPage({ ...newPage, content: e.target.value })}
            placeholder="Zawartość strony..."
            rows="6"
          />
        </div>

        <button onClick={handleAddPage} className="btn-add-day">➕ Dodaj podstronę</button>
      </div>

      <div className="pages-list">
        <h3>📋 Istniejące podstrony ({pages.length})</h3>

        {pages.length === 0 ? (
          <p className="empty-state">Brak podstron. Dodaj pierwszą!</p>
        ) : (
          pages.map((page, idx) => (
            <PageCard
              key={page.id}
              page={page}
              index={idx}
              isEditing={editIdx === idx}
              onEdit={() => setEditIdx(idx)}
              onSave={(updated) => handleEditPage(idx, updated)}
              onCancel={() => setEditIdx(null)}
              onRemove={() => handleRemovePage(idx)}
            />
          ))
        )}
      </div>

      {pages.length > 0 && (
        <button onClick={handleSave} className="btn-save">💾 Zapisz podstrony</button>
      )}
    </div>
  )
}

function PageCard({ page, index, isEditing, onEdit, onSave, onCancel, onRemove }) {
  const [editData, setEditData] = React.useState(page)

  if (isEditing) {
    return (
      <div className="page-card editing">
        <input
          type="text"
          value={editData.title}
          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          placeholder="Tytuł"
        />
        <textarea
          value={editData.content}
          onChange={(e) => setEditData({ ...editData, content: e.target.value })}
          placeholder="Zawartość"
          rows="6"
        />
        <div className="form-buttons">
          <button onClick={() => onSave(editData)} className="btn-save-small">✅ Zapisz</button>
          <button onClick={onCancel} className="btn-cancel">❌ Anuluj</button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-card">
      <div className="page-header">
        <h4>{page.title}</h4>
        <span className="page-slug">/{page.slug}</span>
      </div>
      <p className="page-preview">{page.content.substring(0, 100)}...</p>
      <div className="card-actions">
        <button onClick={onEdit} className="btn-edit">✏️ Edytuj</button>
        <button onClick={onRemove} className="btn-delete-small">🗑️ Usuń</button>
      </div>
    </div>
  )
}

export default ManagePages
