/* Service worker Pokédex v26 — n'intercepte PAS les images (évite les bugs PWA mobile) */
const CACHE_APP = "pokedex-app-v26";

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
            await Promise.all(
                FICHIERS_APPLICATION.map(async (fichier) => {
                    try {
                        const reponse = await fetch(fichier, { cache: "reload" });
                        if (reponse.ok) await cache.put(fichier, reponse);
                    } catch (_) { /* ignore */ }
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
                    .filter((nom) => nom.startsWith("pokedex-") && nom !== CACHE_APP)
                    .map((nom) => caches.delete(nom))
            );
            await self.clients.claim();
        })()
    );
});

function estRequeteImage(url) {
    return (
        url.pathname.includes("/images/") ||
        /\.(png|jpe?g|webp|gif|svg|ico)(\?.*)?$/i.test(url.pathname)
    );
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

    // CRITIQUE : ne jamais intercepter les images — le navigateur les charge normalement
    if (estRequeteImage(url)) return;

    if (requete.mode === "navigate") {
        event.respondWith(
            (async () => {
                try {
                    const reponse = await fetch(requete);
                    if (reponse.ok) {
                        try {
                            const cache = await caches.open(CACHE_APP);
                            await cache.put("./index.html", reponse.clone());
                        } catch (_) { /* ignore */ }
                    }
                    return reponse;
                } catch (_) {
                    return (
                        (await caches.match("./index.html")) ||
                        new Response("Hors ligne", { status: 503 })
                    );
                }
            })()
        );
        return;
    }

    // CSS / JS / icônes app : réseau puis cache
    event.respondWith(
        (async () => {
            try {
                const reponse = await fetch(requete);
                if (reponse.ok) {
                    try {
                        const cache = await caches.open(CACHE_APP);
                        await cache.put(requete, reponse.clone());
                    } catch (_) { /* ignore */ }
                }
                return reponse;
            } catch (_) {
                return (await caches.match(requete)) || Response.error();
            }
        })()
    );
});
