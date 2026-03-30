[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$url = "https://nodejs.org/dist/v20.11.0/node-v20.11.0-win-x64.zip"
$output = "$PSScriptRoot\node.zip"
$extract = "C:\"

Write-Host "Pobieranie Node.js..."
Invoke-WebRequest -Uri $url -OutFile $output

Write-Host "Rozpakowanie..."
Expand-Archive -Path $output -DestinationPath $extract -Force

Write-Host "Przenoszenie do C:\nodejs..."
if (Test-Path "C:\nodejs") {
    Remove-Item "C:\nodejs" -Recurse -Force
}
Rename-Item "C:\node-v20.11.0-win-x64" "C:\nodejs" -Force

Write-Host "Czyszczenie..."
Remove-Item $output

Write-Host "Aktualizowanie PATH..."
$currentPath = [Environment]::GetEnvironmentVariable("PATH", "Machine")
if ($currentPath -notlike "*C:\nodejs*") {
    $newPath = $currentPath + ";C:\nodejs"
    [Environment]::SetEnvironmentVariable("PATH", $newPath, "Machine")
    Write-Host "PATH zaktualizowany"
}

Write-Host "Node.js zainstalowany pomyślnie!"
Write-Host "Uruchom nowy terminal aby zmiany weszły w życie."
