const CACHE_NAME = "pokedex-collection-v22";
const FICHIERS_APPLICATION = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.webmanifest",
    "./icon-192.png",
    "./icon-512.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(FICHIERS_APPLICATION))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((noms) => Promise.all(
                noms
                    .filter((nom) => nom.startsWith("pokedex-collection-") && nom !== CACHE_NAME)
                    .map((nom) => caches.delete(nom))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const requete = event.request;
    if (requete.method !== "GET") return;

    const url = new URL(requete.url);
    if (url.origin !== self.location.origin) return;

    if (requete.mode === "navigate") {
        event.respondWith(
            fetch(requete)
                .then(async (reponse) => {
                    if (reponse.ok) {
                        const cache = await caches.open(CACHE_NAME);
                        await cache.put("./index.html", reponse.clone());
                    }
                    return reponse;
                })
                .catch(() => caches.match("./index.html"))
        );
        return;
    }

    event.respondWith(
        fetch(requete)
            .then(async (reponse) => {
                if (reponse.ok) {
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(requete, reponse.clone());
                }
                return reponse;
            })
            .catch(() => caches.match(requete))
    );
});
