## 🔐 Panel Administratora - Instrukcja Obsługi

### 📌 Jak się zalogować?

**Na stronie** - naciśnij przycisk `🔐` w prawym dolnym rogu strony.

**Skrót klawiaturowy** - wciśnij `Ctrl+Shift+A` aby otworzyć/zamknąć panel administratora.

**Domyślne hasło:** `do-syta-admin`

> ⚠️ **ZMIEŃ hasło!** Edytuj plik `src/components/admin/AdminLogin.jsx` i zmień linię:
> ```javascript
> const ADMIN_PASSWORD = 'do-syta-admin'
> ```
> na własne hasło.

---

## 🎯 Co ty możesz edytować?

### 🔤 Obsługa Polskich Znaków
Aplikacja w pełni obsługuje polskie znaki (ą, ć, ę, ł, ń, ó, ś, ź, ż). 
Jeśli widzisz błędnie wyświetlane znaki - **wyczyść cache przeglądarki** (Ctrl+Shift+Del).

### 1. **🏠 Strona główna**
- Zmień tytuł główny (pojawia się na banerze)
- Zmień podtytuł

### 2. **🍽️ Menu**
- ➕ Dodaj nowe dania
- 🗑️ Usuń dania
- Edytuj ceny
- Kategoryzuj dania (przystawki, sałaty, zupy, dania główne, ryby, desery)

**Jak dodać danie:**
1. Wpisz nazwę dania
2. Wpisz cenę
3. Wybierz kategorię z menu
4. Kliknij "➕ Dodaj danie"
5. Kliknij "💾 Zapisz menu"

### 3. **🌅 Lunch (menu tygodniowe)**
- Edytuj zapisy dla każdego dnia (Pn-Pt)
- Zmień zupę
- Zmień danie główne
- Zmień zakres dat tygodnia

### 4. **📦 Catering**
- Edytuj opis catering'u
- Dodaj/usuń rodzaje usług

### 5. **🎉 Imprezy**
- Edytuj pakiety imprez
- Zmień nazwy pakietów
- Zmień ceny
- Dodaj opisy

### 6. **📞 Kontakt**
- Zmień numery telefonów
- Zmień adres
- Zmień email
- Zmień godziny otwarcia
- Zmień numer konta bankowego

### 7. **📄 Zarządzaj podstronami**
- ➕ Dodaj nową podstronę
- Edytuj zawartość istniejących
- 🗑️ Usuń podstrony

**Jak dodać nową podstronę?**
1. Wpisz tytuł (np. "O nas")
2. URL zostanie wygenerowany automatycznie
3. Wpisz zawartość (czy zwykły tekst czy HTML)
4. Kliknij "➕ Dodaj podstronę"
5. Kliknij "💾 Zapisz podstrony"

Nowa podstrona będzie dostępna na: `https://do-syta.pl/podstrona/o-nas`

---

## 💾 Zapisywanie zmian

Zawsze **kliknij przycisk "💾 Zapisz"** na dole każdej sekcji, aby zachować zmiany.

---

## 📱 Jak zmienić tekst bez admin panelu?

Jeśli wolisz edytować kod bezpośrednio:

1. Otwórz plik komponentu:
   - Menu: `src/components/Menu.jsx`
   - Lunch: `src/components/Lunch.jsx`
   - Kontakt: `src/components/Contact.jsx`
   - Events: `src/components/Events.jsx`
   - Catering: `src/components/Catering.jsx`

2. Znajdź hardcoded dane
3. Edytuj
4. Uruchom `npm run build`
5. Prześlij nowy build na serwer

---

## 🚀 Jak wdrożyć zmiany na stronę do-syta.pl?

### Metoda 1: Automatyczna (Zalecana)

1. **Edytuj w Admin Panelu** (polecane dla nie-programistów)
2. **Przebuduj apkę:**
   ```bash
   npm run build
   ```
3. **Prześlij folder `dist/` na serwer** Zenbox za pomocą FileZilla
4. **Gotowe!** Zmiany będą widoczne na stronie

### Metoda 2: Generator bundle'a

Na Windowsie:
```bash
deploy.cmd
```

Skrypt automatycznie:
- Przebuduje aplikację
- Spakuje pliki
- Przygotuje do wysłania na serwer

---

## ❓ Najczęstsze pytania

**P: Czy mogę zmienić layout strony?**
O: Nie. Admin panel pozwala na zmianę TREŚCI (tekst, ceny, dane), ale nie zmienia wyglądu strony.

**P: Gdzie moje zmiany są zapisane?**
O: W przeglądarce (localStorage). Po wylogowaniu będą dostępne.

**P: Czy mogę dodać zdjęcia?**
O: Nie w tej wersji. Musisz modyfikować folder `src/images/` i przebudowywać aplikację.

**P: Zmieniałem dane, ale nie widzę zmian na stronie.**
O: Musisz:
1. Kliknąć "💾 Zapisz"
2. Przebudować aplikację (`npm run build`)
3. Wysłać nowy kod na serwer (`dist/` folder)
4. Wyczyścić cache przeglądarki (Ctrl+Shift+Del)

**P: Zapomniałem hasła do admin panelu.**
O: Otwórz plik `src/components/admin/AdminLogin.jsx` i zmień hasło w kodzie.

---

## 🔧 Problemy

**Admin panel się nie załadował?**
- Sprawdź czy masz JavaScript włączony w przeglądarce
- Spróbuj inną przeglądarkę
- Wyczyść cache (Ctrl+Shift+Del)

**Zmiany nie pojawiają się?**
- Kliknij "💾 Zapisz"
- Odświeź stronę (F5)
- Wyczyść cache przeglądarki

**Nie mogę się zalogować?**
- Sprawdź czy wpisujesz poprawne hasło
- Domyślnie: `do-syta-admin`
- Jeśli zmieniłeś - sprawdź plik `AdminLogin.jsx`

---

## 📞 Potrzebujesz pomocy?

1. Przeczytaj ten plik
2. Sprawdź sekcję "❓ Najczęstsze pytania"
3. Jeśli problem ciągle występuje, skontaktuj się z programistą

---

**Powodzenia! 🎉**
