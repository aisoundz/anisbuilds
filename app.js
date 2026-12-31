{
const $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'), lib = $('lib');
/* Drawings by lesson id, then by topic. A new lesson uses its topic's drawing until it gets its own. */
const pins = [90, 115, 140, 165, 190, 210].map((x) => `<path d="M${x + 10} 28v154" stroke="#10223a" stroke-width="8"/>`).join('') + [62, 87, 112, 137].map((y) => `<path d="M62 ${y + 5}h196" stroke="#10223a" stroke-width="8"/>`).join('');
const ART = {
  Chips: `<rect width="320" height="210" fill="#4fb3e8"/>${pins}<rect x="82" y="46" width="156" height="118" rx="12" fill="#10223a"/><rect x="100" y="62" width="54" height="86" rx="5" fill="#fff"/><rect x="162" y="62" width="58" height="38" rx="5" fill="#ff7a1a"/><rect x="162" y="108" width="58" height="40" rx="5" fill="#8fd0f2"/>`,
  Payments: '<rect width="320" height="210" fill="#ff7a1a"/><g transform="rotate(-9 160 105)"><rect x="76" y="62" width="190" height="118" rx="14" fill="#d95f08"/><rect x="62" y="48" width="190" height="118" rx="14" fill="#fff"/><path d="M62 74h190v24H62z" fill="#10223a"/><rect x="80" y="118" width="38" height="28" rx="5" fill="#4fb3e8"/><path d="M176 134h56" stroke="#10223a" stroke-width="8" stroke-linecap="round"/></g>',
  AI: '<rect width="320" height="210" fill="#10223a"/><path d="M58 40h150q18 0 18 18v52q0 18-18 18H112l-30 26v-26H58q-18 0-18-18V58q0-18 18-18z" fill="#fff"/><path d="M66 70h116M66 96h72" stroke="#4fb3e8" stroke-width="10" stroke-linecap="round"/><path d="M190 100h74q16 0 16 16v36q0 16-16 16h-6v22l-26-22h-42q-16 0-16-16v-36q0-16 16-16z" fill="#ff7a1a"/><path d="M214 124q2-12 14-12t13 11q0 8-13 14v4M228 153v1" fill="none" stroke="#10223a" stroke-width="7" stroke-linecap="round"/>',
  'the-company-behind-the-chips': '<rect width="320" height="210" fill="#4fb3e8"/><path d="M0 172h320v38H0z" fill="#2f8fc4"/><path d="M62 172V96l48 26V96l48 26V96l48 26V74h44v98z" fill="#10223a"/><path d="M206 74h44v18h-44z" fill="#ff7a1a"/><path d="M80 140h22v18H80zM128 140h22v18h-22zM176 140h22v18h-22z" fill="#fff"/><path d="M228 62q-4-16 12-18 6-14 22-8 18-4 20 12" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
  'the-cleanest-room': '<rect width="320" height="210" fill="#e4f3fc"/><path d="M0 0h320v26H0z" fill="#8fd0f2"/><path d="M40 0h70v14H40zM210 0h70v14h-70z" fill="#fff"/><path d="M90 210q0-66 70-66t70 66z" fill="#fff"/><path d="M160 144q70 0 70 66h-70z" fill="#cfe6f4"/><circle cx="160" cy="98" r="54" fill="#fff"/><path d="M160 44a54 54 0 0 1 0 108z" fill="#cfe6f4"/><rect x="118" y="76" width="84" height="36" rx="18" fill="#10223a"/><path d="M134 90h20" stroke="#4fb3e8" stroke-width="7" stroke-linecap="round"/><circle cx="268" cy="96" r="9" fill="#ff7a1a"/>',
  'the-laser-that-draws-chips': '<rect width="320" height="210" fill="#10223a"/><path d="M0 98h168v14H0z" fill="#ff7a1a"/><path d="M0 102h168v6H0z" fill="#fff"/><g stroke="#ff7a1a" stroke-width="9" stroke-linecap="round"><path d="M196 48V28M196 182v-20M250 105h22M236 65l14-14M236 145l14 14"/></g><circle cx="196" cy="105" r="36" fill="#ff7a1a"/><circle cx="196" cy="105" r="20" fill="#fff"/><path d="M196 -8q13 16 0 22-13-6 0-22z" fill="#8fd0f2"/>',
  'i-gave-an-ai-agent-50-dollars': '<rect width="320" height="210" fill="#10223a"/><path d="M58 50h26l22 84h110l20-62H92" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><circle cx="122" cy="164" r="13" fill="#ff7a1a"/><circle cx="204" cy="164" r="13" fill="#ff7a1a"/><rect x="124" y="30" width="84" height="50" rx="7" fill="#4fb3e8"/><text x="166" y="65" text-anchor="middle" font-size="28" fill="#10223a">$50</text>',
  'the-computer-in-your-card': '<rect width="320" height="210" fill="#ff7a1a"/><rect x="42" y="46" width="184" height="118" rx="14" fill="#10223a"/><rect x="66" y="82" width="56" height="44" rx="8" fill="#fff"/><path d="M66 104h18M104 104h18M84 82v44M104 82v44" stroke="#10223a" stroke-width="5"/><path d="M246 78q18 27 0 54M268 60q30 45 0 90" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
  'the-chip-that-hides-your-card-number': '<rect width="320" height="210" fill="#e4f3fc"/><rect x="106" y="16" width="108" height="180" rx="18" fill="#10223a"/><rect x="117" y="28" width="86" height="156" rx="9" fill="#4fb3e8"/><path d="M140 100V84q0-20 20-20t20 20v16" fill="none" stroke="#10223a" stroke-width="9"/><rect x="130" y="98" width="60" height="46" rx="8" fill="#ff7a1a"/><path d="M160 114v14" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M28 106h2M50 106h2M72 106h2M246 106h2M268 106h2M290 106h2" stroke="#10223a" stroke-width="13" stroke-linecap="round"/>',
  'how-ai-makes-a-video': (() => { let d = '', k = 7; for (let y = 0; y < 11; y++) for (let x = 0; x < 16; x++) { k = (k * 73 + 41) % 997; if (k % 100 < 78 - x * 6) d += `<rect x="${32 + x * 16}" y="${18 + y * 16}" width="16" height="16" fill="${['#fff', '#8fd0f2', '#35506f'][k % 3]}"/>`; } return `<rect width="320" height="210" fill="#2f8fc4"/><rect x="24" y="10" width="272" height="190" rx="12" fill="#10223a"/><circle cx="222" cy="66" r="17" fill="#ff7a1a"/><path d="M222 88v42M222 130l-22 42M222 130l24 40M222 100l-26 18M222 100l26 14" stroke="#ff7a1a" stroke-width="12" stroke-linecap="round" fill="none"/>${d}`; })(),
  'why-fast-chips-sit-and-wait': '<rect width="320" height="210" fill="#4fb3e8"/><path d="M104 26h112v18H104zM104 166h112v18H104z" fill="#10223a"/><path d="M118 44h84q0 40-34 61 34 21 34 61h-84q0-40 34-61-34-21-34-61z" fill="#fff"/><path d="M130 64h60q-6 22-30 36-24-14-30-36zM126 166q4-24 34-32 30 8 34 32z" fill="#ff7a1a"/><path d="M160 100v36" stroke="#ff7a1a" stroke-width="5"/>',
  'what-is-ticking-in-your-phone': '<rect width="320" height="210" fill="#e4f3fc"/><path d="M130 24h60l38 162H92z" fill="#10223a"/><path d="M138 42h44l22 96h-88z" fill="#8fd0f2"/><path d="M160 140L214 34" stroke="#ff7a1a" stroke-width="9" stroke-linecap="round"/><circle cx="194" cy="73" r="14" fill="#ff7a1a"/><path d="M112 156h96" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M252 42q18 26 10 58M68 42q-18 26-10 58" fill="none" stroke="#4fb3e8" stroke-width="7" stroke-linecap="round"/>',
  'why-your-phone-gets-hot': '<rect width="320" height="210" fill="#10223a"/><rect x="112" y="22" width="96" height="172" rx="16" fill="#fff"/><rect x="122" y="34" width="76" height="148" rx="8" fill="#ff7a1a"/><path d="M160 66q30 30 22 58-6 24-22 24t-22-24q-3-16 8-28 2 10 8 12 6-20 6-42z" fill="#fff"/><path d="M84 66q-14 18 0 38t0 38M236 66q14 18 0 38t0 38" fill="none" stroke="#ff7a1a" stroke-width="8" stroke-linecap="round"/>',
  'how-small-is-a-switch': '<rect width="320" height="210" fill="#4fb3e8"/><rect x="62" y="56" width="196" height="98" rx="49" fill="#2f8fc4"/><rect x="56" y="48" width="196" height="98" rx="49" fill="#10223a"/><circle cx="203" cy="97" r="38" fill="#ff7a1a"/><path d="M96 78v38" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'
};
/* Lessons keep the short topic 'AI'; people see the longer name. */
window.POSTS = window.POSTS.filter((p) => !p.from || new Date(p.from) <= new Date());
window.NEXT = window.NEXT.filter((n) => !window.POSTS.some((p) => p.title === n[1]));
const name = (t) => t === 'AI' ? 'AI & Agents' : t;
lib.innerHTML = window.POSTS.map((p) => `<details id="${esc(p.id)}" data-topic="${esc(p.topic)}"><summary><svg class="art" viewBox="0 0 320 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[p.id] || ART[p.topic] || ART.AI}</svg><span class="topic">${esc(name(p.topic))}</span><h3>${esc(p.title)}</h3><span class="hook">${esc(p.body[0])}</span><span class="open"></span></summary><div class="body">${p.video ? `<p><a href="${esc(p.video)}" target="_blank" rel="noopener">Watch the video</a></p>` : ''}${p.body.map((t) => `<p>${esc(t)}</p>`).join('')}<p class="lesson">${esc(p.lesson)}</p><p class="small">Source: ${p.src.map((s) => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(', ')}</p></div></details>`).join('');
const topics = [...new Set(['All', 'Chips', 'AI', 'Payments', ...window.POSTS.map((p) => p.topic)])], show = (t) => {
  for (const d of lib.children) d.hidden = t !== 'All' && d.dataset.topic !== t;
  for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.t === t);
};
$('tabs').innerHTML = topics.map((t) => `<button data-t="${esc(t)}">${esc(name(t))}</button>`).join('');
$('tabs').onclick = (e) => { if (e.target.tagName === 'BUTTON') show(e.target.dataset.t); };
show('All');
/* #chips, #ai and so on show one topic. A lesson's id opens that lesson. */
const open = () => {
  const id = decodeURIComponent(location.hash.slice(1)), t = topics.find((x) => x.toLowerCase() === id), d = $(id);
  if (t) { show(t); $('learn').scrollIntoView(); }
  else if (d && d.tagName === 'DETAILS') { show('All'); d.open = true; d.scrollIntoView(); }
};
for (const a of document.querySelectorAll('.bar a[href^="#"], .hero a[href^="#"]')) a.addEventListener('click', () => { if (a.getAttribute('href') === location.hash) open(); });
addEventListener('hashchange', open); open();
/* The AnisBuilds name goes back to the start of the home page: top, all lessons, none open. */
for (const a of document.querySelectorAll('a.logo, a.home')) a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); history.pushState(null, '', '/'); show('All');
  for (const d of lib.children) d.open = false;
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});
$('next').innerHTML = window.NEXT.map((n) => `<li>${esc(n[1])}<span>${esc(name(n[0]))}</span></li>`).join('');
}
