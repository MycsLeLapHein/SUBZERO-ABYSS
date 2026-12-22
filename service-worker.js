// Réseau d'abord (les mises à jour arrivent), cache en secours (hors-ligne).
const CACHE = "subzero-abyss-1";
const FILES = ["./", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/boulder_1.png", "assets/boulder_2.png", "assets/boulder_3.png", "assets/brick_dig.png", "assets/brick_eat.png", "assets/brick_sleep.png", "assets/brick_walk.png", "assets/food_1.png", "assets/food_2.png", "assets/food_3.png", "assets/iris_dig.png", "assets/iris_eat.png", "assets/iris_sleep.png", "assets/iris_walk.png", "assets/layer_01.jpg", "assets/layer_02.jpg", "assets/layer_03.jpg", "assets/layer_04.jpg", "assets/moon.png", "assets/nova_dig.png", "assets/nova_eat.png", "assets/nova_sleep.png", "assets/nova_walk.png", "assets/o2_1.png", "assets/o2_2.png", "assets/o2_3.png", "assets/power_1.png", "assets/power_2.png", "assets/power_3.png", "assets/ref_1.png", "assets/ref_2.png", "assets/ref_3.png", "assets/sun.png", "assets/tree.png", "assets/void_heart.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("subzero-abyss-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => {
        if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || (e.request.mode === "navigate" ? caches.match("./") : Response.error())))
  );
});
