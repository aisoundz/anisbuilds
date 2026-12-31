/* The switches on the home page. Using a tool turns on its part of the city, and the City page shows the same lights. Kept on this device only. */
{
const read=()=>{try{return JSON.parse(localStorage.getItem('anisbuilds-on')||'[]')}catch{return[]}},all=k=>document.querySelectorAll(`.gate [data-k="${k}"]`);
let on=new Set(read());
const show=()=>{for(const k of['pay','tele','connect'])all(k).forEach(e=>e.classList.toggle('lit',on.has(k)));let own=0;try{own=localStorage.getItem('anisbuilds-light')!=null?1:0}catch{}const n=[...on].length+own;document.getElementById('lit').textContent=n>3?'Your whole city is on.':n?n+' of 4 lights on.':''};
document.querySelectorAll('.lamps li').forEach(li=>{const k=li.dataset.k,peek=v=>document.querySelector(`.scene [data-k="${k}"]`).classList.toggle('lit',v||on.has(k));
 li.addEventListener('pointerenter',()=>peek(true));li.addEventListener('pointerleave',()=>peek(false));li.addEventListener('focusin',()=>peek(true));li.addEventListener('focusout',()=>peek(false));
 li.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{on.add(k);try{localStorage.setItem('anisbuilds-on',JSON.stringify([...on]))}catch{}show()}))});
const again=()=>{on=new Set([...on,...read()]);show()};addEventListener('storage',again);addEventListener('pageshow',again);show();
}
