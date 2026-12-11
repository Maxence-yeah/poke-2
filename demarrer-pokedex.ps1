$ErrorActionPreference = "Stop"

$adresseReseau = "http://+:8765/"
$adresseLocale = "http://127.0.0.1:8765/"
$adresse = $adresseReseau
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add($adresse)
$routes = @{
    "/" = @{ fichier = "index.html"; type = "text/html; charset=utf-8" }
    "/index.html" = @{ fichier = "index.html"; type = "text/html; charset=utf-8" }
    "/style.css" = @{ fichier = "style.css"; type = "text/css; charset=utf-8" }
    "/script.js" = @{ fichier = "script.js"; type = "application/javascript; charset=utf-8" }
    "/manifest.webmanifest" = @{ fichier = "manifest.webmanifest"; type = "application/manifest+json" }
    "/service-worker.js" = @{ fichier = "service-worker.js"; type = "application/javascript; charset=utf-8" }
    "/icon-192.png" = @{ fichier = "icon-192.png"; type = "image/png" }
    "/icon-512.png" = @{ fichier = "icon-512.png"; type = "image/png" }
}

function Obtenir-AdressesLan {
    $ips = @()
    try {
        Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
            Where-Object {
                $_.IPAddress -notlike "127.*" -and
                $_.IPAddress -notlike "169.254.*" -and
                $_.PrefixOrigin -ne "WellKnown"
            } |
            ForEach-Object { $ips += $_.IPAddress }
    } catch {}
    if (-not $ips) {
        try {
            $ips = @(
                [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
                    Where-Object { $_.AddressFamily -eq "InterNetwork" } |
                    ForEach-Object { $_.ToString() } |
                    Where-Object { $_ -notlike "127.*" -and $_ -notlike "169.254.*" }
            )
        } catch {}
    }
    return $ips | Select-Object -Unique
}

try {
    $listener.Start()
    $modeReseau = $true
} catch {
    $listener.Close()
    $listener = [System.Net.HttpListener]::new()
    $listener.Prefixes.Add($adresseLocale)
    $adresse = $adresseLocale
    $modeReseau = $false
    try {
        $listener.Start()
        Write-Host ""
        Write-Host "Acces reseau non autorise : serveur dispo uniquement sur cet ordinateur." -ForegroundColor Yellow
        Write-Host "Astuce Windows : lance ce script en administrateur pour autoriser l'acces telephone." -ForegroundColor Yellow
    } catch {
        Write-Host "Le serveur local n'a pas pu demarrer sur le port 8765." -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
        Read-Host "Appuie sur Entree pour fermer"
        exit 1
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  POKEDEX - Serveur local actif" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Sur cet ordinateur :" -ForegroundColor Green
Write-Host "  http://127.0.0.1:8765/" -ForegroundColor White
Write-Host ""

if ($modeReseau) {
    $ips = Obtenir-AdressesLan
    if ($ips.Count -gt 0) {
        Write-Host "Sur ton TELEPHONE (meme Wi-Fi que le PC) :" -ForegroundColor Green
        foreach ($ip in $ips) {
            Write-Host ("  http://{0}:8765/" -f $ip) -ForegroundColor Yellow
        }
        Write-Host ""
        Write-Host "1. Garde cette fenetre ouverte" -ForegroundColor Gray
        Write-Host "2. Sur le telephone, ouvre Chrome / Safari" -ForegroundColor Gray
        Write-Host "3. Tape l'adresse jaune ci-dessus" -ForegroundColor Gray
        Write-Host "4. (Optionnel) Ajoute a l'ecran d'accueil pour une app" -ForegroundColor Gray
    } else {
        Write-Host "Impossible de detecter l'IP du PC. Regarde dans les parametres reseau." -ForegroundColor Yellow
    }
} else {
    Write-Host "Telephone : inaccessible pour le moment (serveur local seul)." -ForegroundColor Yellow
    Write-Host "Relance en administrateur pour activer l'acces Wi-Fi." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "IMPORTANT : n'ouvre PAS index.html directement depuis les Fichiers du telephone." -ForegroundColor Magenta
Write-Host "Les navigateurs mobiles bloquent souvent les images en mode fichier local." -ForegroundColor Magenta
Write-Host ""
Write-Host "Garde cette fenetre ouverte. Ctrl+C pour arreter." -ForegroundColor Gray
Write-Host ""

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $chemin = $context.Request.Url.AbsolutePath

        if ($context.Request.HttpMethod -notin @("GET", "HEAD")) {
            $context.Response.StatusCode = 405
            $context.Response.Close()
            continue
        }

        $route = $routes[$chemin]
        if ($route) {
            $fichier = Join-Path $PSScriptRoot $route.fichier
            $type = $route.type
        } else {
            $relative = [Uri]::UnescapeDataString($chemin.TrimStart("/")).Replace("/", "\")
            $fichier = Join-Path $PSScriptRoot $relative
            $racine = [System.IO.Path]::GetFullPath($PSScriptRoot).TrimEnd("\") + "\"
            $cheminFichier = [System.IO.Path]::GetFullPath($fichier)
            if (-not $cheminFichier.StartsWith($racine, [StringComparison]::OrdinalIgnoreCase)) {
                $context.Response.StatusCode = 403
                $context.Response.Close()
                continue
            }
            $type = switch ([System.IO.Path]::GetExtension($cheminFichier).ToLowerInvariant()) {
                ".png" { "image/png" }
                ".jpg" { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".webp" { "image/webp" }
                ".json" { "application/json; charset=utf-8" }
                ".ico" { "image/x-icon" }
                ".css" { "text/css; charset=utf-8" }
                ".js" { "application/javascript; charset=utf-8" }
                ".html" { "text/html; charset=utf-8" }
                default { "application/octet-stream" }
            }
        }

        if (-not (Test-Path -LiteralPath $fichier -PathType Leaf)) {
            $context.Response.StatusCode = 404
            $context.Response.Close()
            continue
        }

        $octets = [System.IO.File]::ReadAllBytes($fichier)
        $context.Response.StatusCode = 200
        $context.Response.ContentType = $type
        $context.Response.Headers["Cache-Control"] = "no-cache"
        $context.Response.Headers["X-Content-Type-Options"] = "nosniff"
        # Autorise l'acces depuis le telephone sur le reseau local
        $context.Response.Headers["Access-Control-Allow-Origin"] = "*"
        $context.Response.ContentLength64 = $octets.Length
        if ($context.Request.HttpMethod -ne "HEAD") {
            $context.Response.OutputStream.Write($octets, 0, $octets.Length)
        }
        $context.Response.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
