/* Service worker minimal : sert uniquement a afficher les notifications
   de la page Surveillance (necessaire sur iPad). Aucun cache. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const w = list.find((c) => c.url.includes('/surveillance/'));
    return w ? w.focus() : self.clients.openWindow('./');
  }));
});
