# 🔥 Firebase Setup - 5 MINUT

## ⚡ Krok 1: Stwórz projekt Firebase (2 minuty)

1. Otwórz: https://console.firebase.google.com/
2. Zaloguj się na Google
3. Kliknij **"Utwórz projekt"**
4. Nazwa: **"gospoda-do-syta"**
5. Wyłącz Google Analytics (nie potrzebne)
6. **Utwórz**

Czekaj ~1 minutę na inicjalizację...

---

## ⚡ Krok 2: Włącz Firestore (30 sekund)

W konsoli Firebase:

1. Lewy sidebar → **"Firestore Database"**
2. **"Utwórz bazę danych"**
3. Region: **Europa (europe-west1)**
4. Bezpieczeństwo: **"Tryb testowy"** (na początek)
5. **Utwórz**

---

## ⚡ Krok 3: Skopiuj credentials (1 minuta)

1. Lewy sidebar → **Ustawienia projektu** (koło zębate)
2. **"Konta usług"** tab
3. Kliknij **"Node.js"**
4. Skopiuj wyświetlony kod - tam będą Twoje klucze!

**LUB** (łatwiej):
1. Lewy sidebar → **"Ogólne"**
2. Przewiń do "Twoje aplikacje"
3. Kliknij **"Dodaj aplikację"** → **Web**
4. Skopiuj kod z sekcji `firebaseConfig`

---

## ⚡ Krok 4: Wklej credentials do kodu (1 minuta)

Edytuj plik: `src/services/firebase.js`

Zamień:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

Na to co skopiowałeś z Firebase Console.

**Przykład (ZCENZUROWANY):**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD12345...",
  authDomain: "gospoda-do-syta.firebaseapp.com",
  projectId: "gospoda-do-syta",
  storageBucket: "gospoda-do-syta.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}
```

---

## ⚡ Krok 5: Zbuduj i testuj (30 sekund)

```bash
npm run build
npm run dev
```

Otwórz: http://localhost:5174

Zaloguj się do admin panelu:
- Hasło: `do-syta-admin`

Kliknij 🍽️ Menu → dodaj danie → sprawdź czy pojawia się w Firebase Console

---

## ✅ Gotowe!

Teraz Admin Panel zapisuje **prosto do bazy danych w chmurze**:
- ✅ Dane nie znikają (trwałe)
- ✅ Dostępne z każdego urządzenia
- ✅ Automatycznie synchronizowane
- ✅ Bezpłatne (do 1GB)

---

## 🔒 Bezpieczeństwo (Po testach)

Kiedy będziesz gotów do produkcji, zmień tryb Firestore z **"Testowego"** na **"Produkcyjny"**:

1. Firebase Console → Firestore Database
2. **Rules** tab
3. Zastąp zawartość tym:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
    match /menu/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

To pozwali każdemu czytać menu, ale tylko zalogowani mogą edytować.

---

## 📞 Problemy?

❌ **"Nie udało się załadować Firebase"**
- Sprawdź czy credentials w `firebase.js` są poprawne
- Sprawdź czy skonfigurowałeś Firestore Database

❌ **Dane nie save'ują się**
- Sprawdź browser console na błędy (F12)
- Sprawdź czy jesteś online
- Sprawdź czy projekt Firebase jest aktywny

---

**Powodzenia! 🚀**
