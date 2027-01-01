/* Change VERSION if you manually edit cached files. */
"use strict";
var VERSION = "mapfirst-2769-17-20270101-b30-events";
var SCOPE = new URL(self.registration.scope);
var PREFIX = "leonida-collectibles:" + SCOPE.pathname + ":";
var CACHE = PREFIX + VERSION;
var INDEX_URL = new URL("./index.html", SCOPE).href;
var ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./maps/vice-beach.webp",
  "./maps/vice-city.webp",
  "./maps/vice-dale-county.webp",
  "./maps/belville.webp",
  "./maps/port-gellhorn.webp",
  "./maps/buckskin-swamp.webp",
  "./maps/ambrosia.webp",
  "./maps/mount-kalaga-national-park.webp",
  "./maps/grassrivers.webp",
  "./maps/hamlet.webp",
  "./maps/capri.webp",
  "./maps/leonida-keys.webp",
  "./maps/clean-vice-beach.webp",
  "./maps/clean-vice-city.webp",
  "./maps/clean-vice-dale-county.webp",
  "./maps/clean-belville.webp",
  "./maps/clean-port-gellhorn.webp",
  "./maps/clean-buckskin-swamp.webp",
  "./maps/clean-ambrosia.webp",
  "./maps/clean-mount-kalaga-national-park.webp",
  "./maps/clean-grassrivers.webp",
  "./maps/clean-hamlet.webp",
  "./maps/clean-capri.webp",
  "./maps/clean-leonida-keys.webp",
  "./maps/leonida-all.webp",
  "./maps/clean-leonida-all.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];
var URLS = ASSETS.map(function (p) { return new URL(p, SCOPE).href; });

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(URLS.map(function (url) { return new Request(url, { cache: "no-store" }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return (k.indexOf(PREFIX) === 0 || k.indexOf("leonida-collectibles:") === 0) && k !== CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== SCOPE.origin || url.pathname.indexOf(SCOPE.pathname) !== 0) return;
  var key = url.origin + url.pathname;
  var isDoc = req.mode === "navigate" || key === SCOPE.href || key === INDEX_URL;
  if (isDoc) {
    event.respondWith(
      fetch(new Request(INDEX_URL, { cache: "no-store" })).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(INDEX_URL, copy).catch(function () {});
          });
        }
        return res;
      }).catch(function () {
        return caches.open(CACHE).then(function (cache) {
          return cache.match(INDEX_URL).then(function (hit) {
            return hit || cache.match(SCOPE.href);
          });
        });
      })
    );
    return;
  }
  if (URLS.indexOf(key) === -1) return;
  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(key).then(function (hit) { return hit || fetch(req); });
    })
  );
});
