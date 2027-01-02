/* Expenses Tracker — v122 Date/Note box overlap fix (v121 Smart Repeat + Amount Hero combo (v120 Balance fix (Accounts/Dashboard/My Money Balance income add cheytha month mathram, illenkil Rs0; v119 Left fix (hero Left ee month default-bank income illenkil ₹0, last-month minus carry illa; v118 Pearl Segment + Premium Line icons (compact ivory segmented bar, Expense centre dark-green pill, clean & neat; v117 Fan Open, v116 Dial Wheel, v115 Seven-Day Bars, v111 EMI Timeline Due, Add buttons mukalil (v110 no budget popup, v109 cash book, v108 budget clean — neat & clean budget screen (v107 budget per book + month kept) (v106 pills, v105 widgets, v103 calendar, v101 render fix kept).
   Page navigations are NETWORK-FIRST (fresh HTML whenever online,
   cached copy only as offline fallback) so a new upload shows on
   the very next open instead of getting stuck in old cache.
   Assets stay cache-first with background refresh.
   Old caches are deleted on activate. Data lives in
   localStorage/Drive, never in this cache — untouched. */
var CACHE = "et-v122";
var CORE = ["./", "./index.html", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  "./apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Page asks a waiting worker to take over immediately. */
self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var scope = new URL("./", self.location.href).pathname;
  if (url.pathname.indexOf(scope) !== 0) return;
  if (url.searchParams.has("fresh")) return;

  var isPage = req.mode === "navigate" ||
    url.pathname === scope ||
    /\/index\.html$/.test(url.pathname);

  if (isPage) {
    e.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put("./index.html", copy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match("./index.html", { ignoreSearch: true })
          .then(function (hit) { return hit || caches.match(req, { ignoreSearch: true }); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
