# Gospoda Do Syta - React Website

Identyczny template strony restauracji Gospoda Do Syta stworzony w React z Vite.

🌍 **Wdrażanie na Zenbox (do-syta.pl)? Czytaj:** [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

📝 **Chcesz zmienić zawartość?** [INSTRUKCJA_ZMIAN.md](INSTRUKCJA_ZMIAN.md)

⚡ **Szybka ściąga:** [CHEAT_SHEET.md](CHEAT_SHEET.md)

## 📋 Struktura projektu

```
.
├── public/
│   └── images/          # Folder na zdjęcia (statycznie)
├── src/
│   ├── components/      # Komponenty React
│   ├── styles/          # Pliki CSS
│   ├── App.jsx          # Główny komponent
│   └── main.jsx         # Punkt wejścia
├── index.html           # Plik HTML
├── package.json         # Zależności projektu
├── vite.config.js       # Konfiguracja Vite
└── README.md            # Ten plik
```

## 🚀 Instalacja i uruchomienie

### 1. Zainstaluj zależności
```bash
npm install
```

### 2. Uruchom serwer deweloperski
```bash
npm run dev
```

Aplikacja otworzy się automatycznie na `http://localhost:5173`

### 3. Zbuduj do wysłania na serwer
```bash
npm run build
```

Stworzy folder `dist/` - **to wysyłasz na serwer Zenbox**

### 4. Wysłanie na Zenbox
- Pobierz FileZilla: https://filezilla-project.org/
- Połącz się z: `do-syta.pl` (dane z Zenbox)
- Wgraj zawartość folderu `dist/` do `public_html/`

## 🚀 Deployment

### Dla użytkowników Zenbox:

1. **Przygotuj plik do wysłania:**
   ```bash
   npm run build
   ```

2. **Wyślij na serwer:**
   - Użyj FileZilla lub panelu Zenbox
   - Wgraj zawartość folderu `dist/`
   - Umieść `.htaccess` z tego projektu w `public_html/`

3. **Gotowe!** Strona będzie dostępna na do-syta.pl

📖 **Pełna instrukcja:** [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

## 📝 Zmiana zawartości

Edytuj pliki `.jsx` w folderze `src/components/`:

- `Menu.jsx` - Dania i ceny w menu
- `Lunch.jsx` - Harmonogram lunch'u
- `Catering.jsx` - Oferta cateringowa
- `Events.jsx` - Pakiety na imprezy
- `Contact.jsx` - Telefony, email, adres

**Szczegółowa instrukcja:** [INSTRUKCJA_ZMIAN.md](INSTRUKCJA_ZMIAN.md)

## ⚡ Szybka ściąga

```bash
npm install    # Pierwsza instalacja
npm run dev    # Testowanie (localhost:5173)
npm run build  # Budowanie do wysływki
```

**Pełna ściąga:** [CHEAT_SHEET.md](CHEAT_SHEET.md)

##  Dodawanie zdjęć

Umieść wszystkie zdjęcia w folderze `public/images/`:

- `public/images/hero-bg.jpg` - Tło hero section
- `public/images/placeholder.jpg` - Zdjęcie w sekcji "O nas"
- Inne zdjęcia według potrzeb

W kodzie referencjujesz je jako:
```jsx
<img src="/images/nazwa-zdjecia.jpg" alt="Opis" />
```

## 🎨 Sekcje strony

1. **Header** - Nawigacja responsywna
2. **Hero** - Sekcja powitalna z przyciskami CTA
3. **Welcome** - Informacja o opcjach zamawiania
4. **About** - Historia restauracji
5. **Offer** - Oferta (Menu, Lunch, Catering, Imprezy)
6. **Platforms** - Portale dostarczające (Pyszne.pl, Uber Eats, Bolt Food, Glovo)
7. **Contact** - Dane kontaktowe
8. **Contact Form** - Formularz kontaktowy
9. **Footer** - Stopka

## 🔧 Dostosowanie

### Zmiana kolorów
Kolory są użyte w plikach CSS:
- `#8B4513` - Brązowy (główny)
- `#A0522D` - Siodlany brąz
- `#FFD700` - Złoty (akcenty)

### Zmiana tekstów
Teksty znajdują się w komponentach w folderze `src/components/`

### Linki
Wszyscy linkami do portali i mediów społecznych znajdują się w komponentach - łatwo je zmienić

## 📱 Responsywność

Strona jest w pełni responsywna na:
- Urządzenia mobilne (320px+)
- Tablety (768px+)
- Desktopy (1024px+)

## 💾 Technologie

- **React** 18.2.0
- **Vite** 5.0.8
- **CSS3** z media queries

## 📝 Notatki

- Formularz kontaktowy wyświetla alert - w produkcji podłączyć backend
- Wszystkie linki zewnętrzne otwierają się w nowej karcie
- Strona używa smooth scroll
- Menu mobilne pojawia się na ekranach poniżej 768px

## 🔗 Linki

- [Oryginalna strona](https://do-syta.pl/)
- [Pyszne.pl](https://pyszne.pl/)
- [Uber Eats](https://www.ubereats.com/)
- [Bolt Food](https://food.bolt.eu/)
- [Glovo](https://glovoapp.com/)

---

**Autor**: Stworzony na bazie strony do-syta.pl
**Licencja**: MIT
