/* Counts one light for this device in the AnisBuilds city, once for each building. It sends a random number this device made up and which building. Nothing else.
   connect: they turned on their light. tele: they used the teleprompter. If it can't send, it tries again next time. */
window.cityLight=(part,done)=>{try{
 if(part=='tele'){const o=JSON.parse(localStorage.getItem('anisbuilds-on')||'[]');if(!o.includes(part))localStorage.setItem('anisbuilds-on',JSON.stringify([...o,part]))} // their own window, on this device
 const S='anisbuilds-sent',I='anisbuilds-id',sent=JSON.parse(localStorage.getItem(S)||'[]');if(sent.includes(part))return;
 let id=localStorage.getItem(I);if(!/^[0-9a-f]{32}$/.test(id||'')){id=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem(I,id)}
 fetch('https://connect.anisbuilds.com/api/city',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({part,id}),keepalive:true}).then(r=>r.ok?r.json():0).then(r=>{if(!r)return;let s=[];try{s=JSON.parse(localStorage.getItem(S)||'[]')}catch{}localStorage.setItem(S,JSON.stringify([...new Set([...s,part])]));done&&done(r.fresh)}).catch(()=>{});
}catch{}};
