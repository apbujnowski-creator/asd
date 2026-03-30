# 🚀 DEPLOYMENT GUIDE - Gospoda Do Syta

## Dla osób bez doświadczenia programistycznego

### Krok 1: Instalacja narzędzi (Jednorazowo)

#### Windows:
1. Pobierz Node.js: https://nodejs.org/ (wersja LTS)
2. Zainstaluj - klikaj "Next"
3. Otwórz PowerShell (szukaj w menu Start)
4. Wpisz: `node --version` - powinna pokazać wersję

### Krok 2: Przygotowanie projektu (Jednorazowo)

1. Otwórz terminal w folder z aplikacją
2. Wpisz:
```bash
npm install
```

To pobierze wszystkie potrzebne biblioteki (~300MB, czeka ~5 minut)

### Krok 3: Budowanie strony do wysłania na serwer

Przed każdym wysłaniem na serwer Zenbox:

```bash
npm run build
```

Stworzy folder `dist/` - **To wysyłasz na serwer**

### Krok 4: Wysłanie na serwer Zenbox

#### 🔤 WAŻNE: Polskie znaki

Aplikacja jest skonfigurowana do prawidłowego współpracy z polskimi znakami (ą, ć, ę, ł, ń, ó, ś, ź, ż).

Plik `.htaccess` w folderze `dist/` ustawia kodowanie UTF-8 - **nie usuwaj go!**

#### Opcja A: Przez FTP (Polecam dla nie-programistów)

1. Pobierz FileZilla: https://filezilla-project.org/
2. W FileZilla wpisz dane dostępu:
   - Host: `do-syta.pl` (lub IP z Zenbox)
   - Użytkownik: (email z Zenbox)
   - Hasło: (hasło z Zenbox)
   - Port: 21

3. Skopiuj zawartość folderu `dist/` na serwer do folderu `public_html/`
4. **Sprawdź czy `.htaccess` został wysłany** (pliki zaczynające się na . są czasami ukryte)

#### Opcja B: Panel Zenbox (Jeśli mają)

1. Zaloguj się do panelu Zenbox
2. File Manager → Wgraj pliki z `dist/`
3. Upewnij się że `.htaccess` jest w głównym folderze

---

## 🔄 Jak zmienić zawartość strony?

### Zmiana tekstu/informacji:

1. Otwórz w edytorze (np. Visual Studio Code) plik:
   - Menu: `src/components/Menu.jsx`
   - Lunch: `src/components/Lunch.jsx`
   - Catering: `src/components/Catering.jsx`
   - Events: `src/components/Events.jsx`

2. Zmień tekst (są tam polskie nazwy dań, ceny itd.)

3. Uruchom:
```bash
npm run build
```

4. Wyślij folder `dist/` na serwer

### Zmiana cen:

Wszystkie ceny są w plikach `.jsx` w folderze `src/components/`

Szukaj liczb i zmień je

### Zmiana godzin/kontaktu:

Szukaj w `src/components/Contact.jsx`

---

## ⚙️ Konfiguracja dla Zenbox

Utwórz plik `.htaccess` w głównym folderze serwera (ftp host):

```
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

To pozwala React routerowi działać prawidłowo.

---

## 🆘 Troubleshooting

**Problem: "npm: File cannot be loaded"**
- Rozwiązanie: Zmień politykę PowerShella:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Problem: Zmiany nie są widoczne na stronie**
- Wyczyść cache: Ctrl+Shift+Delete w przeglądarce
- Lub: Ctrl+F5 (hard refresh)

**Problem**: dist/ folder jest za duży?
- Zompress: Kliknij prawym - Send to - Compressed folder
- Wyślij na serwer

---

## 📱 Po co ta aplikacja React?

✅ Jest szybka
✅ Lepszy wygląd na telefonie
✅ Brak potrzeby PHP/bazy danych
✅ Łatwa do zmian
✅ Bezpieczna

---

## 🎁 BONUS: Alternacja automatyczna

Jeśli chcesz, aby strona automatycznie deployowała się po zmianach:

Użyj GitHub Actions + Vercel (darmowe)

Napiszę instrukcję jeśli zainteresowany!

---

**Pytania?** Skontaktuj się z 22 812 65 69 lub gospoda@do-syta.pl
