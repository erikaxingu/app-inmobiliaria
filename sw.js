const C='brokia-v13';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['tarjeta-2027-appia.png','./','index.html','logo-brokia.png','icono-192.png','icono-512.png','manifest.json'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
// Recordatorios locales: la página programa y llama registration.showNotification;
// al tocar el aviso se enfoca BrokIA (o se abre) en la sección del recordatorio.
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const destino=(e.notification.data&&e.notification.data.url)||'./?vista=agenda';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(lista=>{
    for(const c of lista){if('focus' in c){try{c.navigate(destino)}catch(_){}return c.focus()}}
    return clients.openWindow(destino);
  }));
});
