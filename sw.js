/* Raum Worship Hub service worker: app shell offline, data always live from the API. */
const CACHE = "rwh-v31";
const SHELL = ["./", "index.html", "app.js?v=31", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];
// Push (22.12.2026): jede Nachricht muss sichtbar werden, sonst entzieht Safari die Erlaubnis
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "Raum Hub", { body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "icon-192.png", badge: "icon-192.png", data: { url: d.url || "#dashboard" } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const u = String((e.notification.data || {}).url || ""), hash = /^#[A-Za-z0-9=_.-]{1,90}$/.test(u) ? u : "#dashboard";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    const c = l.find(x => x.url.startsWith(self.registration.scope));
    if (!c) return self.clients.openWindow(self.registration.scope + hash);
    c.postMessage({ open: hash }); return c.focus();
  }));
});
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("rwh-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
