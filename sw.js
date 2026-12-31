// ZAR Shift: يفتح بسرعة وبلا إنترنت. كل البيانات على الجهاز (IndexedDB) ولا تغادره
const V = "zarshift-v28";
importScripts("push-sw.js");
const FILES = ["./", "index.html", "app.css", "app.js", "live.js", "docs.js", "check.js", "push.js", "books.js", "backup.js", "manifest.webmanifest", "fonts/alexandria-arabic.woff2", "fonts/alexandria-latin.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("zarshift") && k !== V).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) { const cp = r.clone(); e.waitUntil(caches.open(V).then((c) => c.put(e.request, cp))); } return r;
  }).catch(async () => (await caches.match(e.request)) || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error())));
});
