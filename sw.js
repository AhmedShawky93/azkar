/* طمأنينة — عامل الخدمة
   يخزّن ملفات الموقع حتى يفتح دون إنترنت بعد أول زيارة.
   عند كل تحديث يُرفع رقم VERSION، فتُحذف النسخة القديمة من التخزين
   ويصل الجديد إلى الجهاز عند إعادة التحميل. */

const VERSION = "v5.0.3";
const CACHE = "tamanina-" + VERSION;

const ASSETS = [
  "./",
  "./index.html",
  "./main.css",
  "./main.js",
  "./prayer-times.css",
  "./prayer-times.js",
  "./v4.css",
  "./v4.js",
  "./mushaf.css",
  "./verse-sheet.css",
  "./icons.js",
  "./geomag.js",
  "./ui.css",
  "./verse-sheet.js",
  "./fonts/AmiriQuran-Regular.ttf",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon-180.png",
  "./favicon-32.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // cache: "reload" يتجاوز كاش المتصفح حتى لا تُخزَّن نسخة قديمة
    await cache.addAll(ASSETS.map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(key => key !== CACHE).map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // الصوت والتفسير ومواقيت الصلاة تأتي من مصادر خارجية: تُترك للشبكة
  if (url.origin !== self.location.origin) return;

  // صفحات التنقل: الشبكة أولًا حتى يظهر أي تحديث فورًا، والكاش بديلًا دون إنترنت
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        const cache = await caches.open(CACHE);
        cache.put("./index.html", fresh.clone());
        return fresh;
      } catch {
        const cache = await caches.open(CACHE);
        const fallback = (await cache.match("./index.html")) || (await cache.match("./"));
        return fallback || new Response("غير متاح دون اتصال", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
    return;
  }

  // بقية ملفات الموقع: الكاش أولًا مع تحديث في الخلفية
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request, { ignoreSearch: true });
    const network = fetch(request)
      .then(response => {
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      })
      .catch(() => null);

    if (hit) {
      network.catch(() => {});
      return hit;
    }

    const response = await network;
    return response || new Response("", { status: 504 });
  })());
});
