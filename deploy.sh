#!/bin/bash

# Deployment script dla Zenbox
# Użycie: Wpisz "./deploy.sh" w terminalu

echo "🚀 Budowanie strony..."
npm run build

echo "📦 Kompresowanie folderu dist..."
zip -r dist.zip dist

echo "✅ Gotowe!"
echo ""
echo "Następny krok:"
echo "1. Wgraj dist.zip na serwer Zenbox przez FTP"
echo "2. Rozpakuj plik na serwerze"
echo "3. Wyczyść cache przeglądarki"
echo ""
echo "📝 Pamiętaj umieścić .htaccess w folderze publicznym!"
