// ZAR Shift: يفتح بسرعة وبدون انترنت. كل البيانات على الجهاز (IndexedDB) وما تطلع لأي مكان
const V = "zarshift-v10";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("zarshift") && k !== V).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return r;
  }).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
