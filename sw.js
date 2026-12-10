/* يمسح نفسه: يشيل الكاش القديم ويلغي التسجيل عشان الصفحة الجديدة تتحمّل من الشبكة */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: "window" });
    clients.forEach((c) => c.navigate(c.url).catch(() => {}));
  })());
});
