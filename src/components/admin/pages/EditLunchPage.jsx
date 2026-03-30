import React, { useState } from 'react'
import '../../../styles/AdminPages.css'

function EditLunchPage({ siteData, saveData }) {
  const [schedule, setSchedule] = useState(siteData?.lunchSchedule || [
    {
      day: 'Poniedziałek',
      weekRange: '30.03 - 03.04',
      soup: 'Jarzynowa',
      main: 'Potrawka z kurczaka w sosie śmietanowo-pietruszkowym, ryż'
    }
  ])
  const [editIdx, setEditIdx] = useState(null)
  const [editItem, setEditItem] = useState({})

  const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek']

  const handleEdit = (idx) => {
    setEditIdx(idx)
    setEditItem(schedule[idx])
  }

  const handleSaveEdit = () => {
    const updated = [...schedule]
    updated[editIdx] = editItem
    setSchedule(updated)
    setEditIdx(null)
  }

  const handleAddDay = () => {
    setSchedule([...schedule, {
      day: 'Nowy dzień',
      weekRange: '01.01 - 05.01',
      soup: 'Zupa',
      main: 'Danie główne'
    }])
  }

  const handleRemove = (idx) => {
    setSchedule(schedule.filter((_, i) => i !== idx))
  }

  const handleSave = () => {
    saveData({ lunchSchedule: schedule })
    alert('✅ Lunch harmonogram zaktualizowany!')
  }

  return (
    <div className="edit-page">
      <h2>🌅 Edytuj Lunch</h2>

      <div className="edit-form">
        <button onClick={handleAddDay} className="btn-add-day">➕ Dodaj dzień</button>
      </div>

      <div className="lunch-editor">
        {schedule.map((day, idx) => (
          <div key={idx} className={`lunch-card ${editIdx === idx ? 'editing' : ''}`}>
            {editIdx === idx ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editItem.day}
                  onChange={(e) => setEditItem({ ...editItem, day: e.target.value })}
                  placeholder="Dzień tygodnia"
                />
                <input
                  type="text"
                  value={editItem.weekRange}
                  onChange={(e) => setEditItem({ ...editItem, weekRange: e.target.value })}
                  placeholder="Zakres tygodnia np. 30.03 - 03.04"
                />
                <textarea
                  value={editItem.soup}
                  onChange={(e) => setEditItem({ ...editItem, soup: e.target.value })}
                  placeholder="Zupa"
                />
                <textarea
                  value={editItem.main}
                  onChange={(e) => setEditItem({ ...editItem, main: e.target.value })}
                  placeholder="Danie główne"
                />
                <div className="form-buttons">
                  <button onClick={handleSaveEdit} className="btn-save-small">✅ Zapisz</button>
                  <button onClick={() => setEditIdx(null)} className="btn-cancel">❌ Anuluj</button>
                </div>
              </div>
            ) : (
              <>
                <h4>{day.day}</h4>
                <p className="week-range">{day.weekRange}</p>
                <p><strong>Zupa:</strong> {day.soup}</p>
                <p><strong>Danie:</strong> {day.main}</p>
                <div className="card-actions">
                  <button onClick={() => handleEdit(idx)} className="btn-edit">✏️ Edytuj</button>
                  <button onClick={() => handleRemove(idx)} className="btn-delete-small">🗑️ Usuń</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <button onClick={handleSave} className="btn-save">💾 Zapisz harmonogram</button>
    </div>
  )
}

export default EditLunchPage
