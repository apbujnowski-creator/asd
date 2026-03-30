import React, { useState } from 'react'

export function useAdminData(key) {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(`site_${key}`)
    return saved ? JSON.parse(saved) : {}
  })

  const saveData = (newData) => {
    setData(newData)
    localStorage.setItem(`site_${key}`, JSON.stringify(newData))
  }

  return [data, saveData]
}

export function useAdminImages() {
  const [images, setImages] = useState(() => {
    const saved = localStorage.getItem('site_images')
    return saved ? JSON.parse(saved) : {}
  })

  const uploadImage = (name, file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const base64 = e.target.result
      const updated = { ...images, [name]: base64 }
      setImages(updated)
      localStorage.setItem('site_images', JSON.stringify(updated))
    }
    reader.readAsDataURL(file)
  }

  return [images, uploadImage]
}
