# 📝 ZMIANA ZAWARTOŚCI STRONY - Poradnik Prosty

## Dla osób bez doświadczenia

---

## 🍽️ Zmiana Menu (Dania i ceny)

### LOKALIZACJA: `src/components/Menu.jsx`

1. Otwórz plik w edytorze tekstowym (np. Notepad++)
2. Szukaj: `const categories = {`
3. Znajdujesz listę dań - EDYTUJ:

**Przykład:**
```javascript
{ name: 'Smalec domowy z ogórkiem kiszonym i pieczywem', price: 28.00 },
```

Zmień na:
```javascript
{ name: 'Nowe danie', price: 29.99 },
```

4. Zapisz (Ctrl+S)
5. Wpisz w terminal: `npm run build`
6. Wyślij folder `dist/` na serwer

---

## 🌅 Zmiana Lunch (Zupa i drugie danie)

### LOKALIZACJA: `src/components/Lunch.jsx`

Szukaj: `const lunchSchedule = [`

Przykład:
```javascript
{
  day: 'Poniedziałek',
  weekRange: '30.03 - 03.04',
  soup: 'Jarzynowa',
  main: 'Potrawka z kurczaka...'
}
```

Zmień dowolne pole i zapisz.

---

## 📦 Zmiana Catering (Menu cateringowe)

### LOKALIZACJA: `src/components/Catering.jsx`

Szukaj: `const cateringMenu = {`

Każda kategoria ma swoje dania. Edytuj:
```javascript
{ name: 'Sałatka grecka z sosem winegret', price: '70 zł/kg' }
```

---

## 🎉 Zmiana Imprezy (Pakiety menu)

### LOKALIZACJA: `src/components/Events.jsx`

Szukaj: `const eventMenus = {`

Edytuj dania w poszczególnych pakietach:
```javascript
name: 'Nowa przysawka',
```

Zmień cenę:
```javascript
price: '250 zł netto + 10% serwisu'
```

---

## 📞 Zmiana Kontaktu/Danych

### LOKALIZACJA: `src/components/Contact.jsx`

Tu są telefony, email, adres:

```javascript
<p>📞 <a href="tel:22-812-65-69">22 812 65 69</a></p>
```

Zmień numer na swoje!

---

## 🎨 Zmiana Godzin Otwarcia

### LOKALIZACJA: `src/components/Contact.jsx`

Szukaj: "Godziny otwarcia"

```javascript
<p>Codziennie 10:00 - 21:00</p>
```

Zmień na nowe godziny.

---

## ⚡ SZYBKI WORKFLOW

1. Edytuj plik `.jsx`
2. Zapisz (`Ctrl+S`)
3. Wpisz terminal: `npm run build`
4. Czekaj do końca (będzie napisane "dist ready" lub podobnie)
5. Wgraj folder `dist/` na serwer

---

## 🆘 Porady

✅ **Tworzyć kopię pliku PRZED zmianami** (np. Menu.jsx.bak)

✅ **Nie kasować znaki `{`, `}`, `[`, `]` - są ważne!**

✅ **Zawsze testuj na komputerze (`npm run dev`) zanim wyślesz na serwer**

✅ **Wyczyść cache przeglądarki po zmianach: Ctrl+Shift+Delete**

---

## 🔧 Jak przetestować zanim wysłesz na serwer?

1. Otwórz terminal
2. Wpisz: `npm run dev`
3. Przeglądarkaotworzy się automatycznie na `localhost:5173`
4. Sprawdź zmiany
5. Jeśli OK - `npm run build` -> wysyłaj na serwer

---

## 📧 Potrzebujesz pomocy?

Skontaktuj się z zespołem: gospoda@do-syta.pl
