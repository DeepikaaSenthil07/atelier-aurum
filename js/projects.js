const P = [
 { n: 'Villa Solène', l: 'Cannes · 320 m² · 2025', v: { '--wall': '#e6dfd2', '--floor': '#c8b08a', '--sofa': '#2f3a36', '--accent': '#B08D57' }, t: 'A limestone and oak villa where every room opens to the Mediterranean light.', m: ['Limestone', 'Smoked oak', 'Brushed brass'] },
 { n: 'Maison Obsidian', l: 'Paris · 210 m² · 2024', v: { '--wall': '#2b2b2e', '--floor': '#5a4636', '--sofa': '#8a6f4a', '--accent': '#d4b06a' }, t: 'A dark, lacquered apartment lit entirely by sculptural pendants.', m: ['Lacquer', 'Walnut', 'Antique gold'] },
 { n: 'Casa Terra', l: 'Lisbon · 180 m² · 2025', v: { '--wall': '#c9a483', '--floor': '#7a5236', '--sofa': '#e6dccb', '--accent': '#3d6b4a' }, t: 'Lime-washed clay walls, terracotta and linen in a restored townhouse.', m: ['Clay plaster', 'Terracotta', 'Linen'] },
 { n: 'Penthouse Nord', l: 'Copenhagen · 260 m² · 2023', v: { '--wall': '#dfe3e2', '--floor': '#d9c7a8', '--sofa': '#4b5b66', '--accent': '#B08D57' }, t: 'Pale, quiet and precise: a Nordic penthouse built around the sky.', m: ['Ash', 'Stone', 'Wool'] },
 { n: 'Riad Safran', l: 'Marrakech · 400 m² · 2026', v: { '--wall': '#d9a46a', '--floor': '#8b5a3c', '--sofa': '#1f4a54', '--accent': '#B08D57' }, t: 'Saffron tadelakt and deep teal, reimagined around a central courtyard.', m: ['Tadelakt', 'Cedar', 'Zellige'] }];
const tr = document.getElementById('track');
const setVars = (el, v) => Object.entries(v).forEach(([k, x]) => el.style.setProperty(k, x));
P.forEach((p, i) => {
  tr.insertAdjacentHTML('beforeend', `<article class="card-p" data-i="${i}"><div class="room" data-room data-measure></div><h3 class="mt-3">${p.n}</h3><p class="small text-muted">${p.l}</p></article>`);
  setVars(tr.lastElementChild.querySelector('.room'), p.v);
});
injectRooms(tr);
tr.querySelectorAll('.room').forEach((r, i) => applyTime(r, [45, 90, 20, 35, 70][i]));
const pm = new bootstrap.Modal('#pm'), pr = document.getElementById('pmRoom'), pt = document.getElementById('pmT');
tr.addEventListener('click', e => {
  const c = e.target.closest('.card-p'); if (!c) return; const p = P[c.dataset.i];
  pr.innerHTML = roomSVG(); setVars(pr, p.v); pt.value = 45; applyTime(pr, 45);
  pmName.textContent = p.n; pmLoc.textContent = p.l; pmText.textContent = p.t;
  pmList.innerHTML = p.m.map(x => `<li>— ${x}</li>`).join(''); pm.show();
});
pt.addEventListener('input', e => applyTime(pr, e.target.value));
gsap.registerPlugin(ScrollTrigger);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && innerWidth >= 992) {
  const lenis = new Lenis(); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  gsap.to(tr, { x: () => -(tr.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '#proj', pin: true, scrub: 1, end: () => '+=' + tr.scrollWidth, invalidateOnRefresh: true } });
  gsap.from('.ph h1, .ph .lead-s', { y: 40, opacity: 0, stagger: .15, duration: 1.2 });
}
