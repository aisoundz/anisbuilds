{
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'), lib = document.getElementById('lib');
lib.innerHTML = window.POSTS.map((p) => `<details id="${esc(p.id)}"><summary><span>${esc(p.topic)}</span><h3>${esc(p.title)}</h3><span class="open"></span></summary><div class="body">${p.video ? `<p><a href="${esc(p.video)}" target="_blank" rel="noopener">Watch the video</a></p>` : ''}${p.body.map((t) => `<p>${esc(t)}</p>`).join('')}<p class="lesson">${esc(p.lesson)}</p><p class="small">Source: ${p.src.map((s) => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(', ')}</p></div></details>`).join('');
const open = () => { const d = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', open); open();
}
