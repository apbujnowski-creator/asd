# ⚡ SZYBKA ŚCIĄGA - Najczęstsze Komendy

## 🖥️ Terminal / PowerShell

Wszystkie komendy wpisz w terminalu otwartym w folderze projektu.

### Pierwsze uruchomienie:
```bash
npm install
```

### Testowanie na komputerze PRZED wysłaniem na serwer:
```bash
npm run dev
```
Otwiera: http://localhost:5173

### Budowanie do wysłania na serwer:
```bash
npm run build
```
Tworzy folder `dist/` - **to wysyłasz na Zenbox**

---

## 📂 Gdzie co jest?

```
c:\Users\asus\app\
├── src/
│   ├── components/       ← TUTAJ EDYTUJESZ ZAWARTOŚĆ
│   │   ├── Menu.jsx      ← Menu i ceny
│   │   ├── Lunch.jsx     ← Lunch oferta
│   │   ├── Catering.jsx  ← Catering
│   │   ├── Events.jsx    ← Imprezy
│   │   ├── Contact.jsx   ← Kontakt/telefony
│   │   └── ...
│   └── styles/           ← CSS (design)
├── public/               ← Zdjęcia (images/)
├── dist/                 ← WYSYŁAJ TO NA SERWER
├── package.json
└── DEPLOYMENT_GUIDE.md   ← Instrukcja
```

---

## 🍞 Plik do wysyłki

**Wyślij zawartość folderu `dist/`**

FTP:
- Connect: do-syta.pl (z Zenbox)
- Transfer: dist/* → public_html/

---

## 🔄 Workflow

1. Edytuj plik `.jsx` (tekst, ceny, dania)
2. Zapisz (`Ctrl+S`)
3. `npm run dev` - testuj na localhost
4. `npm run build` - buduj do wysyłki
5. Wyślij `dist/` na serwer przez FTP
6. Gotowe! ✨

---

## 📱 Po co jest React?

Zamiast tradycyjnych stron (PHP) mamy:
- ✅ Szybko
- ✅ Responsywne (mobile)  
- ✅ Brak bazy danych
- ✅ Bezpieczne
- ✅ Łatwe do zmian

---

## 💡 Przykład: Zmiana harmonogramu lunchu

**Plik:** `src/components/Lunch.jsx`

```javascript
{
  day: 'PONIEDZIAŁEK',
  weekRange: '30.03 - 03.04',
  soup: 'Jarzynowa',            ← ZMIEŃ
  main: 'Potrawka z kurczaka...' ← ZMIEŃ
}
```

## 💰 Przykład: Zmiana ceny w menu

**Plik:** `src/components/Menu.jsx`

```javascript
{ name: 'Smalec domowy', price: 28.00 }
                              ↑
                         ZMIEŃ TĘ LICZBĘ
```

---

## 🚨 BŁĘDY - Co robić?

| Problem | Rozwiązanie |
|---------|------------|
| `npm: cannot be loaded` | `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` |
| `EADDRINUSE: port 5173 in use` | Zamknij inne okno npm lub zmień port |
| `Strona nie zmienia się` | `Ctrl+Shift+Delete` (wyczyść cache) + `npm run build` |
| `SyntaxError` | Sprawdź czy nie usunąłeś `{` `}` `[` `]` |

---

## 📞 Kontakt na Zenbox

- Email: gospoda@do-syta.pl
- Phone: 22 812 65 69
- Support: https://zenbox.pl/support

---

**Pytanie? Czytaj: DEPLOYMENT_GUIDE.md lub INSTRUKCJA_ZMIAN.md** 📖
