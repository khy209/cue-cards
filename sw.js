self.addEventListener('install', e=>self.skipWaiting());
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', event=>{
  const act = event.action;
  event.waitUntil((async ()=>{
    const all = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const c of all){ c.postMessage(act==='prev' ? 'prev' : act==='next' ? 'next' : 'open'); }
    if(!act && all[0]) { try{ await all[0].focus(); }catch(e){} }
  })());
});
