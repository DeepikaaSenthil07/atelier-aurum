const $ = id => document.getElementById(id);
let model;
const loadModel = () => model ||= cocoSsd.load();

// K-means colour clustering on a downsampled copy of the image
function palette(img, k = 5) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, 64, 64);
  const d = x.getImageData(0, 0, 64, 64).data, px = [];
  for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);
  let cen = Array.from({ length: k }, () => px[Math.floor(Math.random() * px.length)].slice());
  let lab = new Array(px.length).fill(0);
  for (let it = 0; it < 10; it++) {
    lab = px.map(p => cen.reduce((b, c, i) => {
      const dist = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2;
      return dist < b[0] ? [dist, i] : b;
    }, [Infinity, 0])[1]);
    cen = cen.map((c, i) => {
      const m = px.filter((_, j) => lab[j] === i);
      return m.length ? [0, 1, 2].map(ch => Math.round(m.reduce((s, p) => s + p[ch], 0) / m.length)) : c;
    });
  }
  const count = cen.map((_, i) => lab.filter(l => l === i).length);
  return cen.map((c, i) => ({ c, n: count[i] })).sort((a, b) => b.n - a.n);
}
const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');

$('file').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const img = $('img'); img.classList.remove('d-none');
  img.onload = async () => {
    styleMatch(img);$('palette').innerHTML = palette(img).map(p =>
      `<div class="text-center small"><div class="chip" style="width:64px;background:${hex(p.c)}"></div>${hex(p.c)}</div>`).join('');
    $('status').textContent = 'Loading detector…';
    try {
      const m = await loadModel();
      const res = await m.detect(img);
      const cv = $('boxes'); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
      const g = cv.getContext('2d'); g.lineWidth = Math.max(3, img.naturalWidth / 250);
      g.strokeStyle = '#B08D57'; g.fillStyle = '#B08D57'; g.font = `${Math.max(16, img.naturalWidth / 40)}px Jost`;
      res.forEach(r => { g.strokeRect(...r.bbox); g.fillText(r.class, r.bbox[0] + 6, r.bbox[1] + 22); });
      const names = [...new Set(res.map(r => r.class))];
      $('status').textContent = names.length ? '' : 'No furniture recognised.';
      $('items').innerHTML = names.map(n => `<li>${n}</li>`).join('');
      const want = ['couch', 'chair', 'potted plant', 'bed'];
      const miss = want.filter(w => !names.includes(w));
      $('tips').textContent = miss.length ? `Consider adding: ${miss.join(', ')}.` : '';
    } catch (err) { $('status').textContent = 'Could not load the model. Check your connection.'; }
  };
  img.src = URL.createObjectURL(f);
});

/* Colour-based style estimate: brightness, saturation, warmth and contrast vs. style profiles */
function styleMatch(img) {
  const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 48, 48);
  const d = x.getImageData(0, 0, 48, 48).data, L = []; let S = 0, W = 0; const n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); L.push((mx + mn) / 510); S += mx ? (mx - mn) / mx : 0; W += (r - b) / 255; }
  const mL = L.reduce((a, b) => a + b) / n, sd = Math.sqrt(L.reduce((a, b) => a + (b - mL) ** 2, 0) / n), f = [mL, S / n, W / n, sd], sc = [.25, .2, .15, .1];
  const P = { Minimalist: [.8, .1, 0, .18], 'Art Deco': [.35, .45, .25, .3], Japandi: [.58, .2, .15, .18], Industrial: [.42, .1, -.02, .28], Classical: [.65, .3, .2, .22] };
  const r = Object.entries(P).map(([k, p]) => [k, Math.exp(-p.reduce((s, v, i) => s + ((v - f[i]) / sc[i]) ** 2, 0) / 2)]);
  const t = r.reduce((a, b) => a + b[1], 0) || 1;
  $('styles').innerHTML = r.sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="mb-2 small">${k} ${Math.round(v / t * 100)}%<div class="progress" style="height:4px;background:#222"><div class="progress-bar" style="width:${v / t * 100}%;background:#B08D57"></div></div></div>`).join('');
}
/* Budget estimator: linear regression fitted in the browser on synthetic data */
const rows = [];
[40, 70, 100, 150, 220, 300].forEach(a => [0, 1, 2].forEach(t => { const r = Math.max(1, Math.round(a / 35)); rows.push([[a / 100, a * t / 100, r / 5, r * t / 5, 1], (a * (420 + 520 * t) + r * 3500 * (1 + t)) / 1e4 * (1 + Math.sin(a + t) * .04)]); }));
let w = [0, 0, 0, 0, 0];
for (let it = 0; it < 30000; it++) { const g = [0, 0, 0, 0, 0]; rows.forEach(([x, y]) => { const e = x.reduce((s, v, i) => s + v * w[i], 0) - y; x.forEach((v, i) => g[i] += e * v); }); w = w.map((v, i) => v - .02 * g[i] / rows.length); }
function estimate() {
  const a = +$('ba1').value, r = +$('ba2').value, t = +$('ba3').value, x = [a / 100, a * t / 100, r / 5, r * t / 5, 1];
  const c = x.reduce((s, v, i) => s + v * w[i], 0) * 1e4, f = v => '$' + (Math.round(v / 1000) * 1000).toLocaleString();
  const est = `${f(c * .88)} – ${f(c * 1.12)}`; $('bout').textContent = est;
  const fin = ['Refined', 'Luxury', 'Bespoke'][t];
  $('quote').href = 'contact.html?' + new URLSearchParams({ area: a, rooms: r, finish: fin, est });
}
['ba1', 'ba2', 'ba3'].forEach(i => $(i).addEventListener('input', estimate)); estimate();
