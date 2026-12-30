/* Change VERSION if you manually edit cached files. */
"use strict";
var VERSION = "813133fe32cf";
var SCOPE = new URL(self.registration.scope);
var PREFIX = "leonida-collectibles:" + SCOPE.pathname + ":";
var CACHE = PREFIX + VERSION;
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
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];
var URLS = ASSETS.map(function(p){return new URL(p,SCOPE).href;});

self.addEventListener("install",function(event){
 event.waitUntil(
   caches.open(CACHE).then(function(cache){
     return cache.addAll(URLS.map(function(url){return new Request(url,{cache:"reload"});}));
   }).then(function(){return self.skipWaiting();})
 );
});

self.addEventListener("activate",function(event){
 event.waitUntil(
   caches.keys().then(function(keys){
     return Promise.all(keys.filter(function(k){
       return k.indexOf(PREFIX)===0 && k!==CACHE;
     }).map(function(k){return caches.delete(k);}));
   }).then(function(){return self.clients.claim();})
 );
});

self.addEventListener("fetch",function(event){
 var req=event.request;
 if(req.method!=="GET")return;
 var url=new URL(req.url);
 if(url.origin!==SCOPE.origin || url.pathname.indexOf(SCOPE.pathname)!==0)return;
 var key=url.origin+url.pathname;
 if(req.mode==="navigate" && (key===SCOPE.href || key===new URL("./index.html",SCOPE).href)){
   key=new URL("./index.html",SCOPE).href;
 }
 if(URLS.indexOf(key)===-1)return;
 event.respondWith(
   caches.open(CACHE).then(function(cache){
     return cache.match(key).then(function(hit){return hit||fetch(req);});
   })
 );
});
