/* sw-kill.js — خاموش‌کنندهٔ سرویس‌ورکر قدیمی (نسخهٔ ۲٫۶)
   این فایل را با همین نام و همین مسیر (کنار index.html) به‌عنوان sw.js آپلود کن.
   کارش: پاک‌کردن کش قدیمی + حذف خودش. بعد از دو بار باز کردن سایت، دیگر هیچ کشی جلوی نسخهٔ تازه را نمی‌گیرد. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => { try { c.navigate(c.url); } catch (e) {} });
    } catch (e) {}
  })());
});
self.addEventListener('fetch', () => { /* بدون کش: همهٔ درخواست‌ها مستقیم از شبکه */ });
