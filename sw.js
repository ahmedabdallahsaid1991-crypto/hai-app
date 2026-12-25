/* ============================================================
   HAI Surveillance — service worker
   الشل والأيقونات والخطوط ومكتبات Firebase بتتخزن على الجهاز
   عشان التطبيق يفتح من غير نت. غيّر BUILD مع كل نشرة عشان
   الكاش القديم يتمسح والجديد يتحمّل.
   ============================================================ */
const BUILD = '202612252105';
const CACHE = 'hai-shell-' + BUILD;

const SHELL = [
  './',
  './index.html',
  './app-1.js',
  './app-2b.js',
  './site.webmanifest',
  './favicon.ico',
  './favicon-16.png',
  './favicon-32.png',
  './apple-touch-icon-180.png',
  './icon-48.png',
  './icon-96.png',
  './icon-120.png',
  './icon-152.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png'
];

/* مكتبات وبرمجيات خارجية محتاجة عشان التطبيق يقلع من غير نت */
const EXTERNAL = [
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap'
];

/* النطاقات اللي بنعاملها كأصول (مش بيانات) — نداءات Firebase نفسها مبنلمسهاش */
const ASSET_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com',
  'www.gstatic.com'
];

self.addEventListener('install', function(event){
  event.waitUntil((async function(){
    const cache = await caches.open(CACHE);
    try{
      await cache.addAll(SHELL);
    }catch(e){
      /* لو ملف واحد فشل، منكملش بالباقي بدل ما الـinstall كله يفشل */
      await Promise.all(SHELL.map(function(u){
        return fetch(u, {cache:'reload'}).then(function(res){
          if(res && (res.ok || res.type === 'opaque')) return cache.put(u, res.clone());
        }).catch(function(){});
      }));
    }
    await Promise.all(EXTERNAL.map(function(u){
      return fetch(u, {cache:'reload'}).then(function(res){
        if(res && (res.ok || res.type === 'opaque')) return cache.put(u, res.clone());
      }).catch(function(){});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(event){
  event.waitUntil((async function(){
    const keys = await caches.keys();
    await Promise.all(keys.map(function(k){
      if(k !== CACHE && k.indexOf('hai-shell-') === 0) return caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('message', function(event){
  if(event.data === 'SKIP_WAITING') self.skipWaiting();
});

function isAsset(url){
  return ASSET_HOSTS.indexOf(url.hostname) >= 0;
}

async function networkFirst(request){
  const cache = await caches.open(CACHE);
  try{
    const res = await fetch(request);
    if(res && res.ok) cache.put(request, res.clone());
    return res;
  }catch(e){
    const hit = await cache.match(request, {ignoreSearch:true})
      || await cache.match('./index.html', {ignoreSearch:true})
      || await cache.match('./');
    if(hit) return hit;
    return new Response('<!doctype html><meta charset="utf-8"><title>أوفلاين</title><body style="font-family:Tahoma;padding:24px">التطبيق مش محفوظ على الجهاز لسه — افتحه مرة واحدة والنت شغال.</body>',
      {status: 200, headers: {'Content-Type': 'text/html; charset=utf-8'}});
  }
}

async function staleWhileRevalidate(request){
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, {ignoreSearch:true});
  const network = fetch(request).then(function(res){
    if(res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
    return res;
  }).catch(function(){ return null; });
  return hit || (await network) || new Response('', {status: 504});
}

async function cacheFirst(request){
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, {ignoreSearch:true});
  if(hit) return hit;
  try{
    const res = await fetch(request);
    if(res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
    return res;
  }catch(e){
    return new Response('', {status: 504, statusText: 'offline'});
  }
}

self.addEventListener('fetch', function(event){
  const request = event.request;
  if(request.method !== 'GET') return;
  let url;
  try{ url = new URL(request.url); }catch(e){ return; }
  if(url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if(url.origin === self.location.origin){
    if(request.mode === 'navigate'){ event.respondWith(networkFirst(request)); return; }
    event.respondWith(staleWhileRevalidate(request));
    return;
  }
  if(isAsset(url)){ event.respondWith(cacheFirst(request)); }
});
