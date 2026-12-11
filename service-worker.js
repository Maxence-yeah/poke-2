/* Service worker Pokédex — optimisé GitHub Pages + installation mobile */
const CACHE_APP = "pokedex-app-v28";
const CACHE_IMAGES = "pokedex-images-v28";

const FICHIERS_APPLICATION = [
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.webmanifest",
    "./icon-192.png",
    "./icon-512.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        (async () => {
            const cache = await caches.open(CACHE_APP);
            // Un fichier en échec ne doit pas faire échouer toute l'installation
            await Promise.all(
                FICHIERS_APPLICATION.map(async (fichier) => {
                    try {
                        const reponse = await fetch(fichier, { cache: "reload" });
                        if (reponse.ok) await cache.put(fichier, reponse);
                    } catch (_) {
                        /* ignore */
                    }
                })
            );
            await self.skipWaiting();
        })()
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        (async () => {
            const noms = await caches.keys();
            await Promise.all(
                noms
                    .filter((nom) =>
                        (nom.startsWith("pokedex-") || nom.startsWith("pokedex-collection-")) &&
                        nom !== CACHE_APP &&
                        nom !== CACHE_IMAGES
                    )
                    .map((nom) => caches.delete(nom))
            );
            await self.clients.claim();
        })()
    );
});

function estImage(url) {
    return /\.(png|jpe?g|webp|gif|svg|ico)(\?.*)?$/i.test(url.pathname) ||
        url.pathname.includes("/images/");
}

async function mettreEnCache(nomCache, requete, reponse) {
    // Ne jamais casser le chargement si le cache échoue (redirect, quota, etc.)
    if (!reponse || !reponse.ok || reponse.type === "opaque") return;
    try {
        const cache = await caches.open(nomCache);
        await cache.put(requete, reponse.clone());
    } catch (_) {
        /* ignore quota / invalid response */
    }
}

self.addEventListener("fetch", (event) => {
    const requete = event.request;
    if (requete.method !== "GET") return;

    let url;
    try {
        url = new URL(requete.url);
    } catch (_) {
        return;
    }
    if (url.origin !== self.location.origin) return;

    // Navigation : réseau d'abord, sinon page en cache
    if (requete.mode === "navigate") {
        event.respondWith(
            (async () => {
                try {
                    const reponse = await fetch(requete);
                    await mettreEnCache(CACHE_APP, "./index.html", reponse);
                    return reponse;
                } catch (_) {
                    return (
                        (await caches.match("./index.html")) ||
                        (await caches.match(requete)) ||
                        new Response("Hors ligne", { status: 503, statusText: "Offline" })
                    );
                }
            })()
        );
        return;
    }

    // Images : cache d'abord (rapide hors-ligne / PWA), puis réseau
    if (estImage(url)) {
        event.respondWith(
            (async () => {
                const enCache = await caches.match(requete);
                if (enCache) return enCache;
                try {
                    const reponse = await fetch(requete);
                    await mettreEnCache(CACHE_IMAGES, requete, reponse);
                    return reponse;
                } catch (_) {
                    return (
                        enCache ||
                        new Response("", { status: 404, statusText: "Image introuvable" })
                    );
                }
            })()
        );
        return;
    }

    // CSS / JS / autres : réseau d'abord, cache en secours
    event.respondWith(
        (async () => {
            try {
                const reponse = await fetch(requete);
                await mettreEnCache(CACHE_APP, requete, reponse);
                return reponse;
            } catch (_) {
                return (await caches.match(requete)) || Response.error();
            }
        })()
    );
});
