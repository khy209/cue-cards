self.addEventListener('install', e=>self.skipWaiting());
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()));
async function broadcast(cmd){
  const all = await self.clients.matchAll({type:'window', includeUncontrolled:true});
  for (const c of all) c.postMessage(cmd);
  return all;
}
self.addEventListener('notificationclick', event=>{
  const act = event.action;
  event.waitUntil((async ()=>{
    const all = await broadcast(act==='prev' ? 'prev' : act==='next' ? 'next' : 'open');
    if(!act && all[0]) { try{ await all[0].focus(); }catch(e){} }
  })());
});
self.addEventListener('message', event=>{
  const d = event.data;
  if(d==='next'||d==='prev') event.waitUntil(broadcast(d));
});
