// 하루하루를 열심히 (친구용) - 앱 설치용 서비스 워커 (화면은 항상 구글 서버에서 새로 불러옵니다)
const CACHE='haruharu-friend-v1', SHELL=['./','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x.startsWith('haruharu-friend-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const c=res.clone(); caches.open(CACHE).then(x=>x.put(r,c)); return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
