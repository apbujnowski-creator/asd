import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

// 🔥 KONFIGURACJA FIREBASE
// Paste tutaj Twoje dane z Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)

// ==================== MENU ====================
export const addMenuItem = async (item) => {
  try {
    const docRef = await addDoc(collection(db, "menu"), {
      ...item,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return docRef.id
  } catch (error) {
    console.error("❌ Błąd dodawania dania:", error)
    throw error
  }
}

export const updateMenuItem = async (id, item) => {
  try {
    await updateDoc(doc(db, "menu", id), {
      ...item,
      updatedAt: new Date()
    })
  } catch (error) {
    console.error("❌ Błąd aktualizacji dania:", error)
    throw error
  }
}

export const deleteMenuItem = async (id) => {
  try {
    await deleteDoc(doc(db, "menu", id))
  } catch (error) {
    console.error("❌ Błąd usuwania dania:", error)
    throw error
  }
}

export const getMenuItems = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "menu"))
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error("❌ Błąd pobierania menu:", error)
    return []
  }
}

// ==================== LUNCH ====================
export const updateLunchSchedule = async (schedule) => {
  try {
    const docRef = doc(db, "settings", "lunch")
    await updateDoc(docRef, {
      schedule: schedule,
      updatedAt: new Date()
    }).catch(async () => {
      // Jeśli dokument nie istnieje, utwórz go
      await addDoc(collection(db, "settings"), {
        id: "lunch",
        schedule: schedule,
        createdAt: new Date()
      })
    })
  } catch (error) {
    console.error("❌ Błąd aktualizacji lunchu:", error)
    throw error
  }
}

export const getLunchSchedule = async () => {
  try {
    const docRef = doc(db, "settings", "lunch")
    const docSnap = await getDocs(collection(db, "settings"))
    const lunch = docSnap.docs.find(doc => doc.data().id === "lunch")
    return lunch ? lunch.data().schedule : null
  } catch (error) {
    console.error("❌ Błąd pobierania lunchu:", error)
    return null
  }
}

// ==================== CONTACT ====================
export const updateContactInfo = async (info) => {
  try {
    const docRef = doc(db, "settings", "contact")
    await updateDoc(docRef, {
      ...info,
      updatedAt: new Date()
    }).catch(async () => {
      await addDoc(collection(db, "settings"), {
        id: "contact",
        ...info,
        createdAt: new Date()
      })
    })
  } catch (error) {
    console.error("❌ Błąd aktualizacji kontaktu:", error)
    throw error
  }
}

export const getContactInfo = async () => {
  try {
    const docSnap = await getDocs(collection(db, "settings"))
    const contact = docSnap.docs.find(doc => doc.data().id === "contact")
    return contact ? contact.data() : null
  } catch (error) {
    console.error("❌ Błąd pobierania kontaktu:", error)
    return null
  }
}

// ==================== CATERING ====================
export const updateCateringServices = async (services) => {
  try {
    const docRef = doc(db, "settings", "catering")
    await updateDoc(docRef, {
      services: services,
      updatedAt: new Date()
    }).catch(async () => {
      await addDoc(collection(db, "settings"), {
        id: "catering",
        services: services,
        createdAt: new Date()
      })
    })
  } catch (error) {
    console.error("❌ Błąd aktualizacji cateringu:", error)
    throw error
  }
}

export const getCateringServices = async () => {
  try {
    const docSnap = await getDocs(collection(db, "settings"))
    const catering = docSnap.docs.find(doc => doc.data().id === "catering")
    return catering ? catering.data().services : []
  } catch (error) {
    console.error("❌ Błąd pobierania cateringu:", error)
    return []
  }
}

// ==================== EVENTS ====================
export const updateEventMenus = async (menus) => {
  try {
    const docRef = doc(db, "settings", "events")
    await updateDoc(docRef, {
      menus: menus,
      updatedAt: new Date()
    }).catch(async () => {
      await addDoc(collection(db, "settings"), {
        id: "events",
        menus: menus,
        createdAt: new Date()
      })
    })
  } catch (error) {
    console.error("❌ Błąd aktualizacji imprez:", error)
    throw error
  }
}

export const getEventMenus = async () => {
  try {
    const docSnap = await getDocs(collection(db, "settings"))
    const events = docSnap.docs.find(doc => doc.data().id === "events")
    return events ? events.data().menus : []
  } catch (error) {
    console.error("❌ Błąd pobierania imprez:", error)
    return []
  }
}

// ==================== CUSTOM PAGES ====================
export const addCustomPage = async (page) => {
  try {
    const docRef = await addDoc(collection(db, "pages"), {
      ...page,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return docRef.id
  } catch (error) {
    console.error("❌ Błąd dodawania strony:", error)
    throw error
  }
}

export const updateCustomPage = async (id, page) => {
  try {
    await updateDoc(doc(db, "pages", id), {
      ...page,
      updatedAt: new Date()
    })
  } catch (error) {
    console.error("❌ Błąd aktualizacji strony:", error)
    throw error
  }
}

export const deleteCustomPage = async (id) => {
  try {
    await deleteDoc(doc(db, "pages", id))
  } catch (error) {
    console.error("❌ Błąd usuwania strony:", error)
    throw error
  }
}

export const getCustomPages = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "pages"))
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error("❌ Błąd pobierania stron:", error)
    return []
  }
}
