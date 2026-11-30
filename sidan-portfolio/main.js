// A-to-Z project gallery: loads assets/a-to-z/01.jpg … NN.jpg if present, skips missing files.
document.querySelectorAll('.atoz-gallery').forEach(g => {
  const folder = g.dataset.folder, n = +g.dataset.count || 6;
  for (let i = 1; i <= n; i++) {
    const src = `${folder}${String(i).padStart(2, '0')}.jpg`;
    const probe = new Image();
    probe.onload = () => {
      const fig = document.createElement('figure');
      fig.style.order = i;
      const img = document.createElement('img');
      img.src = src; img.alt = `Residential project photo ${i}`; img.dataset.lb = '';
      fig.appendChild(img); g.appendChild(fig);
    };
    probe.src = src;
  }
});

// Lightbox
const lb = document.getElementById('lb');
const lbImg = lb.querySelector('img');
const lbCap = lb.querySelector('.lb-cap');
let group = [], idx = 0;

function show(i) {
  idx = (i + group.length) % group.length;
  const el = group[idx];
  lbImg.src = el.currentSrc || el.src;
  lbImg.alt = el.alt;
  const cap = el.closest('figure')?.querySelector('figcaption');
  lbCap.textContent = cap ? cap.textContent.replace(/^(\d+)/, '$1 · ') : el.alt;
}
document.addEventListener('click', e => {
  const t = e.target;
  if (t.matches('img[data-lb]')) {
    group = [...t.closest('section').querySelectorAll('img[data-lb]')];
    show(group.indexOf(t));
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
});
function close() { lb.hidden = true; document.body.style.overflow = ''; }
lb.querySelector('.lb-close').onclick = close;
lb.querySelector('.lb-prev').onclick = () => show(idx - 1);
lb.querySelector('.lb-next').onclick = () => show(idx + 1);
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});

// Swipe left/right in the lightbox on phones
let touchX = null;
lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  touchX = null;
});

// Hide the phone Call/WhatsApp bar on the cover and in the contact section
const cta = document.getElementById('cta');
function updateCta() {
  const coverVisible = document.querySelector('.cover').getBoundingClientRect().bottom > innerHeight * 0.5;
  const contactVisible = document.getElementById('contact').getBoundingClientRect().top < innerHeight;
  cta.classList.toggle('hide', coverVisible || contactVisible || !lb.hidden);
}
addEventListener('scroll', updateCta, { passive: true });
updateCta();

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.project-head, .lede, .facts, .process, .index-item, .info-block, .hero-shot')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

// ===== Cover slideshow =====
(() => {
  const slides = [...document.querySelectorAll('.slideshow img')];
  const names = ['Exterior', 'Living', 'Master bedroom', 'Dining', 'Kids’ bedroom'];
  const num = document.getElementById('slideNum'), name = document.getElementById('slideName');
  if (!slides.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let i = 0;
  setInterval(() => {
    slides[i].classList.remove('on');
    i = (i + 1) % slides.length;
    slides[i].classList.add('on');
    num.textContent = String(i + 1).padStart(2, '0');
    name.textContent = names[i];
  }, 5000);
})();

// ===== Count-up stats =====
const statIo = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count, t0 = performance.now();
  const step = t => {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  statIo.unobserve(el);
}), { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => statIo.observe(el));

// ===== Drawing -> room switcher =====
document.querySelectorAll('.d2r-tabs button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.d2r-tabs button').forEach(b => b.classList.toggle('on', b === btn));
  const d = document.getElementById('d2rD'), r = document.getElementById('d2rR');
  [d, r].forEach(x => x.classList.add('fade'));
  setTimeout(() => {
    [d, r].forEach(x => { x.onload = () => x.classList.remove('fade'); });
    d.src = `assets/drawings/${btn.dataset.d}.jpg`; d.alt = `${btn.dataset.n} section drawing`;
    r.src = `assets/renders/${btn.dataset.r}.jpg`; r.alt = `${btn.dataset.n} 3D render`;
  }, 300);
}));

// ===== VIEW cursor over images (mouse only) =====
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const c = document.createElement('div');
  c.className = 'cursor'; c.textContent = 'VIEW';
  document.body.appendChild(c);
  addEventListener('mousemove', e => {
    c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px';
    c.classList.toggle('show', !!e.target.closest('img[data-lb]') && lb.hidden);
  }, { passive: true });
}

// ===== Titles slide up word by word =====
document.querySelectorAll('.title').forEach(t => {
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3 && n.textContent.trim()) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); s.textContent = part;
        w.appendChild(s); frag.appendChild(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
  });
  walk(t);
  t.querySelectorAll('.w>span').forEach((s, k) => { s.style.transitionDelay = (k * 90) + 'ms'; });
});
const titleIo = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); titleIo.unobserve(e.target); }
}), { threshold: 0.3 });
document.querySelectorAll('.title').forEach(t => titleIo.observe(t));
