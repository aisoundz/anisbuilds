/* The city. One block for each thing Anis builds, in the order he shares them. Block 1 sits in the middle and the city grows around it.
   To add one: put it at the end of BLOCKS. Give it a 'from' time and it stays hidden (crane and "Next block goes up") until then.
   phone: a page that puts it on a phone, if it has one. Shows a second link.
   look: a drawing from LOOKS below. Leave it out to get a plain building. */
window.BLOCKS = window.BLOCKS || [
  { name: 'HT7 Pay', look: 'pay', tag: 'Free practice', text: 'Tell an agent what you need and set a limit. It finds real products, and nothing happens without your yes. No card needed.', url: 'https://ht7pay.com', cta: 'Try HT7 Pay', phone: 'https://ht7pay.com/get' },
  { from: '2027-01-12T07:00:00-08:00', name: 'AnisBuilds Teleprompter', look: 'prompter', tag: 'Free', text: 'Film yourself on your phone while you read your script. Read it like a no-look pass.', url: '/teleprompter/#get', cta: 'Get it free' }
];
{
const FULL = 49, $ = (id) => document.getElementById(id), up = (b) => !b.from || new Date(b.from) <= new Date(), B = window.BLOCKS.filter(up), later = window.BLOCKS.find((b) => !up(b));
const P = (x, y, z = 0) => [(x - y) * 60, (x + y) * 30 - z], pts = (...a) => a.map((p) => p.map((n) => n.toFixed(1)).join()).join(' ');
const poly = (c, ...a) => `<polygon points="${pts(...a)}" fill="${c}"/>`;
/* A box from (x0,y0) to (x1,y1), z0 to z1. c = [top, left side, right side] */
const box = (x0, y0, x1, y1, z0, z1, c) => poly(c[1], P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)) + poly(c[2], P(x1, y1, z0), P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1)) + poly(c[0], P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1));
/* Flat art on a side of a box. Coordinates start at the side's top left corner; 60 = one block wide. */
const left = (x, y, z, s) => { const p = P(x, y, z); return `<g transform="matrix(1 .5 0 1 ${p[0]} ${p[1]})">${s}</g>`; };
const right = (x, y, z, s) => { const p = P(x, y, z); return `<g transform="matrix(1 -.5 0 1 ${p[0]} ${p[1]})">${s}</g>`; };
const C = { hot: ['#ffa15c', '#ff7a1a', '#d95f08'], ink: ['#35506f', '#1b3656', '#10223a'], sky: ['#8fd0f2', '#4fb3e8', '#2f8fc4'], white: ['#fff', '#e9f1f7', '#cbdce8'] };
const win = (w, h, n, m, c) => { let s = ''; for (let r = 0; r < m; r++) for (let i = 0; i < n; i++) s += `<rect x="${5 + i * (w - 6) / n}" y="${7 + r * h}" width="${(w - 6) / n - 4}" height="${h - 6}" rx="1" fill="${c}"/>`; return s; };
const LOOKS = {
  pay: (x, y) => box(x + .12, y + .12, x + .88, y + .88, 0, 20, C.ink)
    + left(x + .12, y + .88, 20, '<rect x="5" y="5" width="15" height="15" rx="1" fill="#8fd0f2"/><rect x="25" y="5" width="15" height="10" rx="1" fill="#8fd0f2"/>') + right(x + .88, y + .88, 20, '<rect x="5" y="5" width="36" height="10" rx="1" fill="#4fb3e8"/>')
    + box(x + .2, y + .2, x + .8, y + .8, 20, 96, C.hot)
    + left(x + .2, y + .8, 96, `<text x="18" y="16" text-anchor="middle" font-size="11.5" fill="#fff">HT7</text><text x="18" y="27" text-anchor="middle" font-size="11.5" fill="#fff">PAY</text><g transform="translate(0 28)">${win(36, 14, 3, 3, '#ffe0c7')}</g>`)
    + right(x + .8, y + .8, 96, win(36, 14, 3, 5, '#ffb987'))
    + box(x + .3, y + .46, x + .7, y + .54, 96, 124, C.white) + left(x + .3, y + .54, 124, '<path d="M0 5h24v5H0z" fill="#10223a"/><rect x="3" y="15" width="6" height="5" rx="1" fill="#4fb3e8"/>'),
  prompter: (x, y) => box(x + .12, y + .12, x + .88, y + .88, 0, 40, C.sky)
    + left(x + .12, y + .88, 40, '<rect x="6" y="10" width="13" height="30" rx="1" fill="#10223a"/><rect x="24" y="10" width="16" height="13" rx="1" fill="#e4f3fc"/>') + right(x + .88, y + .88, 40, win(45, 14, 3, 2, '#8fd0f2'))
    + box(x + .16, y + .5, x + .84, y + .6, 46, 92, C.ink) + left(x + .16, y + .6, 92, '<path d="M6 11h29M6 20h24M6 29h28" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="38" r="3" fill="#ff7a1a"/>'),
  plain: (x, y, i) => {
    const c = [C.sky, C.white, C.ink, C.hot][(i * 7 + (i >> 2)) % 4], h = 26 + (i * 37) % 62, a = .16 + (i % 3) * .04, w = (1 - 2 * a) * 60, lit = c === C.ink ? '#ffb987' : c === C.white ? '#8fd0f2' : '#fff';
    return box(x + a, y + a, x + 1 - a, y + 1 - a, 0, h, c) + left(x + a, y + 1 - a, h, win(w, 13, 3, Math.floor((h - 6) / 13), lit)) + (i % 3 ? '' : box(x + .36, y + .36, x + .64, y + .64, h, h + 16, c));
  }
};
const crane = (x, y) => { const p = P(x + .5, y + .5); return `<g transform="translate(${p[0]} ${p[1]}) scale(.62)"><path d="M0 4V-78M-20-78H40M0-92L-20-78M0-92L40-78M0-92V-78" fill="none" stroke="#10223a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g class="hook"><path d="M32-78v28" stroke="#10223a" stroke-width="2"/><rect x="23" y="-50" width="18" height="14" rx="2" fill="#ff7a1a"/></g></g>`; };
/* Spots in order: the middle, then around it, ring by ring, until it is a full square. */
const spots = [[0, 0]]; for (let x = 0, y = 0, d = 0, n = 1; spots.length < FULL + 1; d++, n += d % 2 ? 0 : 1) for (let k = 0; k < n; k++) { x += [1, 0, -1, 0][d % 4]; y += [0, 1, 0, -1][d % 4]; spots.push([x, y]); }
const n = Math.min(B.length, FULL), done = n === FULL, all = spots.slice(0, done ? n : n + 1), deep = (a, b) => a[0] + a[1] - b[0] - b[1];
const tile = ([x, y], i) => i < n ? box(x + .03, y + .03, x + .97, y + .97, -9, 0, ['#fff', '#8fd0f2', '#4fb3e8']) : `<polygon points="${pts(P(x + .06, y + .06), P(x + .94, y + .06), P(x + .94, y + .94), P(x + .06, y + .94))}" fill="#fff" fill-opacity=".45" stroke="#2f8fc4" stroke-width="2" stroke-dasharray="6 6"/>`;
const wire = spots.slice(1, all.length).map((s, i) => { const a = P(spots[i][0] + .5, spots[i][1] + .5), b = P(s[0] + .5, s[1] + .5); return `<path d="M${a}L${b}" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round"/>`; }).join('');
const order = all.map((s, i) => [s, i]).sort((a, b) => deep(a[0], b[0]));
let under = '';
if (done) { const lo = -3.5, hi = 4.5; for (let k = -3; k < 4; k++) under += box(k + .3, lo - .55, k + .7, lo, -26, -18, C.hot) + box(lo - .55, k + .3, lo, k + .7, -26, -18, C.hot); under += box(lo, lo, hi, hi, -34, -9, C.ink); for (let k = -3; k < 4; k++) under += box(k + .3, hi, k + .7, hi + .55, -26, -18, C.hot) + box(hi, k + .3, hi + .55, k + .7, -26, -18, C.hot); }
const xs = all.flatMap(([x, y]) => [P(x, y + 1)[0], P(x + 1, y)[0]]), ys = all.flatMap(([x, y]) => [P(x, y)[1] - 108, P(x + 1, y + 1)[1] + 16]);
let x0 = Math.min(...xs) - 8, x1 = Math.max(...xs) + 8, y0 = Math.min(...ys), y1 = Math.max(...ys); if (done) { x0 -= 95; x1 += 95; y1 += 80; }
$('city').innerHTML = `<svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" role="group" aria-label="A map of a small city. Each building is something Anis built.">${under}${order.map(([s, i]) => tile(s, i)).join('')}${wire}${order.map(([s, i]) => i < n ? `<g class="b" data-i="${i}" ${n < 13 ? `tabindex="0" role="button" aria-label="${B[i].name || 'Building'}"` : ''} style="--d:${Math.min(i * 90, 900)}ms">${(LOOKS[B[i].look] || LOOKS.plain)(s[0], s[1], i)}</g>` : crane(s[0], s[1])).join('')}</svg>`;
const pick = (i) => { const b = B[i], a = $('blockLink'); $('blockName').textContent = b.name; $('blockTag').textContent = b.tag; $('blockText').textContent = b.text; a.textContent = b.cta; a.href = b.url; $('blockPhone').hidden = !b.phone; if (b.phone) $('blockPhone').href = b.phone; $('blockNo').textContent = `Block ${i + 1}`; };
if (B[n - 1].url) pick(n - 1);
$('city').onclick = (e) => { const g = e.target.closest('.b'); if (g && B[g.dataset.i].url) pick(+g.dataset.i); };
$('city').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.b'); if (g) { e.preventDefault(); pick(+g.dataset.i); } } };
$('nextBlock').textContent = later ? `Next block goes up ${new Date(later.from).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}.` : 'The next block is going up soon.';
if ('IntersectionObserver' in window) { $('city').classList.add('wait'); new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { $('city').classList.remove('wait'); o.disconnect(); } }, { threshold: .25 }).observe($('city')); }
}
