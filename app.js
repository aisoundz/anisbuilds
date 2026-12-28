{
const $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'), lib = $('lib');
/* Drawings by lesson id, then by topic. A new lesson uses its topic's drawing until it gets its own. */
const pins = [90, 115, 140, 165, 190, 210].map((x) => `<path d="M${x + 10} 28v154" stroke="#10223a" stroke-width="8"/>`).join('') + [62, 87, 112, 137].map((y) => `<path d="M62 ${y + 5}h196" stroke="#10223a" stroke-width="8"/>`).join('');
const ART = {
  Chips: `<rect width="320" height="210" fill="#4fb3e8"/>${pins}<rect x="82" y="46" width="156" height="118" rx="12" fill="#10223a"/><rect x="100" y="62" width="54" height="86" rx="5" fill="#fff"/><rect x="162" y="62" width="58" height="38" rx="5" fill="#ff7a1a"/><rect x="162" y="108" width="58" height="40" rx="5" fill="#8fd0f2"/>`,
  Payments: '<rect width="320" height="210" fill="#ff7a1a"/><g transform="rotate(-9 160 105)"><rect x="76" y="62" width="190" height="118" rx="14" fill="#d95f08"/><rect x="62" y="48" width="190" height="118" rx="14" fill="#fff"/><path d="M62 74h190v24H62z" fill="#10223a"/><rect x="80" y="118" width="38" height="28" rx="5" fill="#4fb3e8"/><path d="M176 134h56" stroke="#10223a" stroke-width="8" stroke-linecap="round"/></g>',
  AI: '<rect width="320" height="210" fill="#10223a"/><path d="M58 40h150q18 0 18 18v52q0 18-18 18H112l-30 26v-26H58q-18 0-18-18V58q0-18 18-18z" fill="#fff"/><path d="M66 70h116M66 96h72" stroke="#4fb3e8" stroke-width="10" stroke-linecap="round"/><path d="M190 100h74q16 0 16 16v36q0 16-16 16h-6v22l-26-22h-42q-16 0-16-16v-36q0-16 16-16z" fill="#ff7a1a"/><path d="M214 124q2-12 14-12t13 11q0 8-13 14v4M228 153v1" fill="none" stroke="#10223a" stroke-width="7" stroke-linecap="round"/>',
  'the-company-behind-the-chips': '<rect width="320" height="210" fill="#4fb3e8"/><path d="M0 172h320v38H0z" fill="#2f8fc4"/><path d="M62 172V96l48 26V96l48 26V96l48 26V52h44v120z" fill="#10223a"/><path d="M206 52h44v18h-44z" fill="#ff7a1a"/><path d="M80 140h22v18H80zM128 140h22v18h-22zM176 140h22v18h-22z" fill="#fff"/><path d="M228 40q-4-16 12-18 6-14 22-8 18-4 20 12" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
  'the-cleanest-room': '<rect width="320" height="210" fill="#e4f3fc"/><path d="M0 0h320v26H0z" fill="#8fd0f2"/><path d="M40 0h70v14H40zM210 0h70v14h-70z" fill="#fff"/><path d="M90 210q0-66 70-66t70 66z" fill="#fff"/><path d="M160 144q34 0 52 20v46h-52z" fill="#cfe6f4"/><circle cx="160" cy="98" r="54" fill="#fff"/><path d="M160 44a54 54 0 0 1 0 108z" fill="#cfe6f4"/><rect x="118" y="76" width="84" height="36" rx="18" fill="#10223a"/><path d="M134 90h20" stroke="#4fb3e8" stroke-width="7" stroke-linecap="round"/><circle cx="268" cy="96" r="9" fill="#ff7a1a"/>',
  'the-laser-that-draws-chips': '<rect width="320" height="210" fill="#10223a"/><path d="M0 98h168v14H0z" fill="#ff7a1a"/><path d="M0 102h168v6H0z" fill="#fff"/><g stroke="#ff7a1a" stroke-width="9" stroke-linecap="round"><path d="M196 48V28M196 182v-20M250 105h22M236 65l14-14M236 145l14 14"/></g><circle cx="196" cy="105" r="36" fill="#ff7a1a"/><circle cx="196" cy="105" r="20" fill="#fff"/><path d="M196 -8q13 16 0 22-13-6 0-22z" fill="#8fd0f2"/>',
  'how-small-is-a-switch': '<rect width="320" height="210" fill="#4fb3e8"/><rect x="62" y="56" width="196" height="98" rx="49" fill="#2f8fc4"/><rect x="56" y="48" width="196" height="98" rx="49" fill="#10223a"/><circle cx="203" cy="97" r="38" fill="#ff7a1a"/><path d="M96 78v38" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'
};
lib.innerHTML = window.POSTS.map((p) => `<details id="${esc(p.id)}" data-topic="${esc(p.topic)}"><summary><svg class="art" viewBox="0 0 320 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[p.id] || ART[p.topic] || ART.AI}</svg><span class="topic">${esc(p.topic)}</span><h3>${esc(p.title)}</h3><span class="hook">${esc(p.body[0])}</span><span class="open"></span></summary><div class="body">${p.video ? `<p><a href="${esc(p.video)}" target="_blank" rel="noopener">Watch the video</a></p>` : ''}${p.body.map((t) => `<p>${esc(t)}</p>`).join('')}<p class="lesson">${esc(p.lesson)}</p><p class="small">Source: ${p.src.map((s) => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(', ')}</p></div></details>`).join('');
const topics = ['All', ...new Set(window.POSTS.map((p) => p.topic))], show = (t) => {
  for (const d of lib.children) d.hidden = t !== 'All' && d.dataset.topic !== t;
  for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.textContent === t);
};
$('tabs').innerHTML = topics.map((t) => `<button>${esc(t)}</button>`).join('');
$('tabs').onclick = (e) => { if (e.target.tagName === 'BUTTON') show(e.target.textContent); };
show('All');
const open = () => { const d = $(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === 'DETAILS') { show('All'); d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', open); open();
const end = (yes) => {
  $('ask').hidden = true; $('done').hidden = false; $('card').style.display = yes ? '' : 'none';
  $('dt').textContent = yes ? 'Your real card stayed hidden.' : 'Nothing was bought.';
  $('dp').textContent = yes ? 'The agent got a card number made for this one purchase. This was pretend, so no money moved.' : 'The agent has to stop when you say no. That is how it should work.';
  $('again').focus({ preventScroll: true });
};
$('yes').onclick = () => end(true); $('no').onclick = () => end(false);
$('again').onclick = () => { $('done').hidden = true; $('ask').hidden = false; $('yes').focus({ preventScroll: true }); };
}
