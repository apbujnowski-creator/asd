@echo off
REM Deployment script dla Windows - Gospoda Do Syta

echo.
echo === GOSPODA DO SYTA - DEPLOYMENT ===
echo.

echo [1/3] Budowanie strony...
call npm run build

if errorlevel 1 (
    echo Blad podczas budowania!
    pause
    exit /b 1
)

echo.
echo [2/3] Kompresowanie folderu dist...

REM Usun stary zip jezeli istnieje
if exist dist.zip del dist.zip

REM Uzyj powershell do kompresowania (dostepny w Windows 10+)
powershell -Command "Compress-Archive -Path dist -DestinationPath dist.zip -Force"

echo.
echo [3/3] Sukces!
echo.
echo ===================================
echo GOTOWE DO WYSYŁKI NA SERWER
echo ===================================
echo.
echo Instrukcja:
echo 1. Otwórz FileZilla
echo 2. Połącz się z do-syta.pl (dane z Zenbox)
echo 3. Wgraj plik "dist.zip" do public_html/
echo 4. Rozpakuj na serwerze
echo 5. Wyczyść cache przeglądarki
echo 6. Gotowe!
echo.
echo Pamiętaj: Umieść .htaccess w folderze publicznym!
echo.
pause
