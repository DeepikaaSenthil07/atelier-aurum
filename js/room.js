/* Shared: illustrated room, time-of-day lighting, measuring cursor */
let _rid = 0;
function roomSVG() {
  const id = ++_rid; let pl = '';
  for (let i = 0; i <= 16; i++) pl += `<line x1="${150 + i * 31.25}" y1="330" x2="${i * 50}" y2="500"/>`;
  return `<svg class="rsvg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated living room">
<defs>
<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<radialGradient id="gl${id}"><stop offset="0" stop-color="#ffd58a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient>
<linearGradient id="fg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
<clipPath id="wc${id}"><rect x="230" y="105" width="190" height="170"/></clipPath></defs>
<polygon class="ce" points="0,0 800,0 650,60 150,60"/>
<rect class="wall" x="150" y="60" width="500" height="270"/>
<polygon class="w2" points="0,0 150,60 150,330 0,500"/><polygon class="w2" points="800,0 650,60 650,330 800,500"/>
<polygon class="fl" points="0,500 800,500 650,330 150,330"/><g class="pl">${pl}</g>
<polygon points="0,500 800,500 650,330 150,330" fill="url(#fg${id})"/>
<rect x="150" y="318" width="500" height="12" fill="#000" opacity=".12"/>
<g clip-path="url(#wc${id})"><rect x="230" y="105" width="190" height="170" fill="url(#sk${id})"/>
<circle class="sunc" cx="300" cy="150" r="16" fill="#fff4c9"/><path d="M230 275L262 232L300 262L345 222L420 275Z" fill="#33445a" opacity=".5"/></g>
<rect x="230" y="105" width="190" height="170" fill="none" stroke="#1b1a19" stroke-width="7"/><path d="M325 105V275M230 190H420" stroke="#1b1a19" stroke-width="4"/>
<rect class="lin" x="196" y="95" width="36" height="200" rx="4"/><rect class="lin" x="418" y="95" width="36" height="200" rx="4"/>
<rect x="480" y="112" width="112" height="92" fill="#171717"/><circle class="ac" cx="520" cy="152" r="22"/><rect x="545" y="140" width="30" height="48" fill="#efe8da"/><path d="M492 192Q530 170 580 196" stroke="#B08D57" fill="none" stroke-width="2"/>
<rect class="wd" x="480" y="236" width="120" height="6"/><ellipse cx="505" cy="226" rx="9" ry="12" fill="#efe8da"/><rect x="540" y="220" width="40" height="16" fill="#2b2b2e"/>
<polygon class="rug" points="275,372 575,372 660,470 190,470" fill="#e9e1d1" opacity=".9"/><polygon points="290,380 560,380 635,462 215,462" fill="none" stroke="#B08D57" stroke-width="1.5" opacity=".7"/>
<ellipse cx="425" cy="352" rx="150" ry="9" fill="#000" opacity=".22"/>
<rect class="sf" x="290" y="258" width="290" height="68" rx="16"/><rect class="sf2" x="300" y="296" width="270" height="40" rx="10"/>
<rect class="sf" x="268" y="276" width="34" height="68" rx="14"/><rect class="sf" x="568" y="276" width="34" height="68" rx="14"/>
<rect class="sf2" x="312" y="272" width="76" height="30" rx="8"/><rect class="sf2" x="398" y="272" width="76" height="30" rx="8"/><rect class="sf2" x="484" y="272" width="76" height="30" rx="8"/>
<rect class="ac" x="282" y="344" width="6" height="10"/><rect class="ac" x="582" y="344" width="6" height="10"/>
<ellipse cx="430" cy="414" rx="72" ry="17" fill="#000" opacity=".25"/><ellipse cx="430" cy="404" rx="72" ry="17" class="wd"/><rect x="410" y="394" width="34" height="6" fill="#efe8da"/><rect class="ac" x="455" y="388" width="12" height="14" rx="2"/>
<path d="M622 335V170" stroke="#1b1a19" stroke-width="4"/><path d="M622 170Q568 140 566 192" stroke="#1b1a19" stroke-width="3" fill="none"/><ellipse cx="622" cy="336" rx="22" ry="6" fill="#1b1a19"/>
<path d="M546 196L586 196L576 166L556 166Z" fill="#f3e6c8"/><circle class="glow" cx="566" cy="190" r="130" fill="url(#gl${id})"/>
<path d="M400 0V138" stroke="#1b1a19" stroke-width="2"/><path d="M366 156Q400 112 434 156Z" class="ac"/><ellipse class="glow" cx="400" cy="170" rx="120" ry="90" fill="url(#gl${id})"/>
<rect x="164" y="398" width="46" height="58" rx="6" fill="#a4623f"/>
<g class="lf"><ellipse cx="180" cy="360" rx="12" ry="42" transform="rotate(-28 187 398)"/><ellipse cx="190" cy="352" rx="12" ry="46"/><ellipse cx="200" cy="362" rx="12" ry="40" transform="rotate(26 187 398)"/></g>
<polygon class="beam" points="248,330 412,330 540,500 130,500"/>
<rect class="shade" width="800" height="500"/></svg>`;
}
const TS = [
  { p: 0, s1: [255, 176, 130], s2: [255, 214, 170], sh: .22, l: .5, b: .35 },
  { p: .4, s1: [108, 170, 230], s2: [190, 222, 248], sh: 0, l: 0, b: .55 },
  { p: .8, s1: [70, 50, 110], s2: [240, 120, 90], sh: .2, l: .55, b: .2 },
  { p: 1, s1: [14, 18, 40], s2: [40, 40, 90], sh: .6, l: 1, b: 0 }];
function applyTime(el, v) {
  const t = v / 100; let i = TS.findIndex(s => s.p >= t); i = Math.max(1, i);
  const a = TS[i - 1], b = TS[i], k = (t - a.p) / (b.p - a.p), m = (x, y) => x + (y - x) * k, c = (x, y) => x.map((n, j) => Math.round(m(n, y[j])));
  const set = (n, val) => el.style.setProperty(n, val);
  set('--sky1', `rgb(${c(a.s1, b.s1)})`); set('--sky2', `rgb(${c(a.s2, b.s2)})`);
  set('--shade', m(a.sh, b.sh)); set('--lamp', m(a.l, b.l)); set('--beam', m(a.b, b.b));
  const s = el.querySelector('.sunc');
  if (s) { s.setAttribute('cx', 250 + t * 150); s.setAttribute('cy', 250 - Math.sin(Math.min(1, t * 1.2) * Math.PI) * 120); }
}
function injectRooms(root = document) {
  root.querySelectorAll('[data-room]:not([data-done])').forEach(el => { el.dataset.done = 1; el.insertAdjacentHTML('afterbegin', roomSVG()); applyTime(el, 45); });
}
injectRooms();
/* Measuring-tape cursor */
if (matchMedia('(hover:hover)').matches) {
  const c = document.createElement('div'); c.id = 'cur'; c.innerHTML = '<i></i><i></i><b></b>'; document.body.append(c);
  addEventListener('mousemove', e => {
    c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    const t = e.target.closest && e.target.closest('[data-measure]');
    c.querySelector('b').textContent = t ? `${(t.offsetWidth / 100).toFixed(1)} m × ${(t.offsetHeight / 100).toFixed(1)} m` : `${e.clientX} · ${e.clientY}`;
    c.classList.toggle('on', !!t);
  });
}
