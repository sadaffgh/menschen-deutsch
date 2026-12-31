// Menschen Deutsch service worker (generated at build time)
const CACHE = 'menschen-deutsch-11bo8s4';
const PRECACHE = ["./","./index.html","./ar.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./icons/icon.svg","./assets/index-kADm1cgR.css","./assets/i18n-dict-0-D_ANd3u_.js","./assets/i18n-dict-1-BxDiCL9x.js","./assets/i18n-dict-2-CiD1cDvx.js","./assets/i18n-dict-3-C-1eTW3N.js","./assets/i18n-dict-4-Dcl6igCf.js","./assets/i18n-dict-5-B2SB2yXh.js","./assets/i18n-dict-extra-D0hyqppb.js","./assets/i18n-dict-content-a1-CNLeBteH.js","./assets/i18n-dict-content-a2-D1zhZ9Lb.js","./assets/i18n-dict-content-b1-Uhq1NlAV.js","./assets/i18n-dict-auth-install-DZJyOU2G.js","./assets/i18n-dict-legal-account-C800D5WL.js","./assets/i18n-dict-bank-cases-DuNypavd.js","./assets/i18n-dict-bank-partizip-DlyBJSPE.js","./assets/i18n-dict-bank-verbprep-CMYG-dLV.js","./assets/i18n-dict-bank-adjectives-DBc4O46q.js","./assets/i18n-dict-text-01-04-BjuWJKwh.js","./assets/i18n-dict-text-05-08-CMZq1gkD.js","./assets/i18n-dict-text-09-12-BpM3ddaI.js","./assets/i18n-dict-text-13-16-CaX0VkMn.js","./assets/i18n-dict-text-17-20-2V7BN9m1.js","./assets/i18n-dict-text-21-24-Bjeebmbp.js","./assets/i18n-dict-lern-01-10-7XRPegYY.js","./assets/i18n-dict-lern-02-03-BlFMqSxd.js","./assets/i18n-dict-lern-04-05-5wzDW_f2.js","./assets/i18n-dict-lern-06-09-BxibLbUL.js","./assets/i18n-dict-lern-11-12-Bp2cJNey.js","./assets/i18n-dict-lern-13-14-_hXKtROt.js","./assets/i18n-dict-lern-15-16-DNO1Aen8.js","./assets/i18n-dict-lern-17-18-_xRkcpiG.js","./assets/i18n-dict-lern-19-20-CrPvDTEU.js","./assets/i18n-dict-lern-21-22-B5iHg2bi.js","./assets/i18n-dict-lern-23-24-BlWEmXlk.js","./assets/i18n-dict-lern-a2-1-ERvCp3FA.js","./assets/i18n-dict-lern-a2-2-yVscbbrC.js","./assets/i18n-dict-lern-b1-1-SDNvuS5s.js","./assets/i18n-dict-lern-b1-2-Dz0E8nBW.js","./assets/i18n-dict-comm-a1-1-y6lHbV9o.js","./assets/i18n-dict-comm-a1-2-BJBHmiUL.js","./assets/i18n-dict-comm-a2-1-CzjBQtDq.js","./assets/i18n-dict-comm-a2-2-CLZKvEMl.js","./assets/i18n-dict-comm-b1-1-BLwaCd1m.js","./assets/i18n-dict-comm-b1-2-dA-kU-Cv.js","./assets/i18n-dict-exercise-fix-BBHgFq_C.js","./assets/i18n-dict-grammar-bank-a1-DMHetlfc.js","./assets/i18n-dict-grammar-bank-a2-zUBMkvyW.js","./assets/i18n-dict-grammar-bank-b1-BwXhzYH9.js","./assets/i18n-dict-conj-tables-BreVG7PX.js","./assets/i18n-dict-paradigm-tables-EoPLw_IO.js","./assets/data-vocab-BftgD7E7.js","./assets/data-dialogues-BUv0lMW8.js","./assets/data-lessons-a1-rest-t6tkjquA.js","./assets/data-lessons-a2-1-Dtd9UGKC.js","./assets/data-lessons-a2-2-BKtZ9Tcp.js","./assets/data-lessons-a2-9ykwgl-s.js","./assets/data-lessons-b1-1-BRB6cO5O.js","./assets/data-lessons-b1-2-CvFWrvXB.js","./assets/data-lessons-b1-CkdE7vWi.js","./assets/data-lern-a1-01-10-CyRy0ggp.js","./assets/data-lern-a1-02-03--ZJfoN_f.js","./assets/data-lern-a1-04-05-BfCG1bx0.js","./assets/data-lern-a1-06-09-BWF7MeMv.js","./assets/data-lern-a1-11-12-CJYakzRJ.js","./assets/data-lern-a1-13-14-B0VdFEdS.js","./assets/data-lern-a1-15-16-DmmQy2Lr.js","./assets/data-lern-a1-17-18-kXru97BD.js","./assets/data-lern-a1-19-20-K2DGYEPV.js","./assets/data-lern-a1-21-22-CDpASoAG.js","./assets/data-lern-a1-23-24-D87oHxgC.js","./assets/data-lern-a1-xAkPtVJI.js","./assets/data-text-a1-01-04-B44mZjMe.js","./assets/data-text-a1-05-08-L-lu80hD.js","./assets/data-text-a1-09-12-CgoCQVtY.js","./assets/data-text-a1-13-16-CmqyQzVU.js","./assets/data-text-a1-17-20-ClUN_ymF.js","./assets/data-text-a1-21-24-B3kgJu6N.js","./assets/data-text-a1-CpVz-lm9.js","./assets/data-comm-a1-1-CcTvigs_.js","./assets/data-comm-a1-2-ptSfew2a.js","./assets/data-comm-a2-1-DDeN6vnH.js","./assets/data-comm-a2-2-DQQoNaJQ.js","./assets/data-comm-b1-1-yE2cBazW.js","./assets/data-comm-b1-2-DjpRZQSZ.js","./assets/data-paradigm-tables-DTnaIfTU.js","./assets/data-curriculum-D_BNnppY.js","./assets/data-grammar-CRrIEmR-.js","./assets/data-conjugate-BOtv3MOn.js","./assets/data-cases-tuE56Rg-.js","./assets/data-verbPrepositions-DlBjIxsB.js","./assets/data-adjectives-CkxeFAU4.js","./assets/data-letterCombos-Dv3Qn4Mc.js","./assets/data-exercises-Duqd-cnj.js","./assets/data-grammar-bank-a1-BwYBGfT4.js","./assets/data-grammar-bank-a2--7OcLvmw.js","./assets/data-grammar-bank-b1-CGbkHeAs.js","./assets/data-exerciseEngine-MaZzj9kk.js","./assets/data-partizip-Cc2KrUjq.js","./assets/index-Cf6ugLZt.js","./assets/dist-BP1AEBSL.js"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) =>
        fetch(url, { cache: 'no-store' }).then((response) => {
          if (!response.ok) throw new Error(url);
          return cache.put(url, response);
        }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;


  // Navigations: network first so a new deploy shows immediately,
  // cached shell as the offline fallback. Only the app shell itself
  // refreshes the cached index.html — a share page such as ar.html
  // must never overwrite it, or the offline app would become the
  // redirect page.
  if (request.mode === 'navigate') {
    const isAppShell = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (isAppShell) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match(isAppShell ? './index.html' : request, { ignoreSearch: true })
          .then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Hashed assets and icons: cache first, fill cache on first fetch.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
