const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);
if (!reduce) {
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
// Draw SVG paths (loader, then floor plan)
function draw(sel, dur, delay = 0) {
  document.querySelectorAll(sel).forEach(p => {
    const l = p.getTotalLength ? p.getTotalLength() : 600;
    if (reduce) return;
    gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: dur, delay, ease: 'power2.inOut' });
  });
}
draw('#loader .draw', 1.4);
setTimeout(() => {
  gsap.to('#loader', { opacity: 0, duration: .8, onComplete: () => document.getElementById('loader').remove() });
  draw('#plan .draw', 2.4);
  gsap.from('.hero h1, .hero .lead-s, .hero .btn', { y: 40, opacity: 0, stagger: .15, duration: 1.2, ease: 'power3.out' });
}, reduce ? 0 : 1700);

// Scroll-built house
const names = ['Foundation', 'Structure', 'Walls & roof', 'Interiors', 'Lighting'];
const nameEl = document.getElementById('stageName');
ScrollTrigger.create({
  trigger: '#build', start: 'top top', end: 'bottom bottom', scrub: true,
  onUpdate: s => {
    const p = s.progress * 5;
    names.forEach((_, i) => {
      const el = document.getElementById('s' + i);
      el.style.opacity = Math.min(1, Math.max(0, p - i));
      el.style.transform = `translateY(${(1 - Math.min(1, Math.max(0, p - i))) * 20}px)`;
    });
    nameEl.textContent = names[Math.min(4, Math.floor(p))];
  }
});

// Time-of-day light
const room = document.getElementById('room');
document.getElementById('tod').addEventListener('input', e => applyTime(room, e.target.value));
applyTime(room, 45);
// Before / after + material swap
const top_ = document.getElementById('baTop');
document.getElementById('cmp').addEventListener('input', e => top_.style.clipPath = `inset(0 0 0 ${e.target.value}%)`);
top_.style.clipPath = 'inset(0 0 0 50%)';
document.querySelectorAll('.sw').forEach(b => b.addEventListener('click', () => top_.style.setProperty(b.dataset.v, b.dataset.c)));
// Interactive floor plan
const plan = document.getElementById('plan'), info = document.getElementById('planInfo');
[['Living', 20, 20, 180, 130, '5.4 × 3.9 m · oak, linen, brass'], ['Dining', 200, 20, 180, 190, '5.4 × 5.7 m · marble, walnut'],
 ['Kitchen', 200, 210, 180, 70, '5.4 × 2.1 m · basalt, brushed steel'], ['Suite', 20, 150, 180, 130, '5.4 × 3.9 m · plaster, silk, oak']].forEach(([n, x, y, w, h, t]) => {
  const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  r.setAttribute('class', 'zone'); r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', h);
  r.addEventListener('mouseenter', () => info.innerHTML = `<span class="gold">${n}</span> · ${t}`);
  plan.appendChild(r);
});
