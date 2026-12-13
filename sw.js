self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('あすなが勉強を記録しました', {
    body: 'タップして勉強ノートを開く',
    icon: new URL('apple-touch-icon.png', self.registration.scope).href
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const appUrl = self.registration.scope;
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows.find(client => client.url.startsWith(appUrl));
    if (existing) await existing.focus();
    else await self.clients.openWindow(appUrl);
  })());
});
