{
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'), lib = document.getElementById('lib');
lib.innerHTML = window.POSTS.map((p) => `<details id="${esc(p.id)}"><summary><span>${esc(p.topic)}</span><h3>${esc(p.title)}</h3><span class="open"></span></summary><div class="body">${p.video ? `<p><a href="${esc(p.video)}" target="_blank" rel="noopener">Watch the video</a></p>` : ''}${p.body.map((t) => `<p>${esc(t)}</p>`).join('')}<p class="lesson">${esc(p.lesson)}</p><p class="small">Source: ${p.src.map((s) => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(', ')}</p></div></details>`).join('');
const open = () => { const d = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', open); open();
for (const f of document.querySelectorAll('.signup')) f.onsubmit = async (e) => {
  e.preventDefault(); const b = f.querySelector('button'), s = f.querySelector('.status'); b.disabled = true; s.textContent = 'Signing you up...';
  try { const r = await fetch(f.action, { method: 'POST', body: new FormData(f) }), j = await r.json(); if (!r.ok || !j.success) throw 0; f.reset(); s.textContent = 'Almost there. Check your email and tap confirm.'; }
  catch { s.textContent = "That didn't go through. Check the address and try again."; }
  b.disabled = false;
};
}
