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

try {
    $listener.Start()
} catch {
    $listener.Close()
    $listener = [System.Net.HttpListener]::new()
    $listener.Prefixes.Add($adresseLocale)
    $adresse = $adresseLocale
    try {
        $listener.Start()
        Write-Host "Acces reseau non autorise : serveur disponible uniquement sur cet ordinateur." -ForegroundColor Yellow
    } catch {
        Write-Host "Le serveur local n'a pas pu demarrer sur le port 8765." -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
        Read-Host "Appuie sur Entree pour fermer"
        exit 1
    }
}

Write-Host "Le Pokedex est disponible sur $adresse" -ForegroundColor Green
Write-Host "Garde cette fenetre ouverte pendant que tu utilises l'application."
Write-Host "Appuie sur Ctrl+C pour arreter le serveur."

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
