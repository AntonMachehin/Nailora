/* Premium Web Push. Dedicated scope; never controls the main application. */
const premiumHome=new URL('./',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let p={},raw='';
 try{if(event.data){raw=event.data.text();p=JSON.parse(raw)||{};}}
 catch(_){p={body:raw};}
 const title=String(p.title||'Мой бьюти мастер · Premium').slice(0,100);
 const body=String(p.body||'Новое уведомление в Premium.').slice(0,500);
 event.waitUntil(self.registration.showNotification(title,{
  body,
  icon:new URL('my-beauty-rose-192.png?icon=festive-1',premiumHome).href,
  tag:String(p.tag||'').slice(0,100),
  data:{url:premiumHome}
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true})){
   const current=new URL(client.url);
   if(current.origin===self.location.origin&&current.pathname.startsWith(new URL(premiumHome).pathname))return client.focus();
  }
  return self.clients.openWindow(premiumHome);
 })());
});
