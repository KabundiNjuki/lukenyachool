/* ================================================================
   THE LUKENYA SCHOOLS — Transport Page
   ================================================================ */

export const ZONES = [
  {
    id: 1,
    color: '#3B2A5E',
    fee: 16000,
    areas: [
      'Simba Cement', 'Green Park', 'Daystar University',
      'Lukenya Boys', 'Lukenya Girls', 'Lukenya Getaway',
      'Game Ranch / Swara (Pick & Drop at Small World)'
    ],
    // approximate map coords in a 1000x600 SVG viewBox (illustrative only)
    pins: [
      { name: 'Simba Cement',       x: 470, y: 320 },
      { name: 'Daystar University', x: 520, y: 300 },
      { name: 'Lukenya Boys',       x: 500, y: 355 },
      { name: 'Lukenya Girls',      x: 545, y: 340 },
      { name: 'Small World',        x: 585, y: 375 }
    ]
  },
  {
    id: 2,
    color: '#5A4182',
    fee: 21000,
    areas: [
      'Karibu Homes', 'Lukenya Hills Park', 'Paradise Park',
      'Gimo', 'Sidai Estate', 'NHC', 'Stoni Athi Estate',
      'Moke Gardens (Daystar)'
    ],
    pins: [
      { name: 'Karibu Homes',      x: 420, y: 280 },
      { name: 'Paradise Park',     x: 445, y: 260 },
      { name: 'NHC',               x: 400, y: 305 },
      { name: 'Stoni Athi Estate', x: 380, y: 330 }
    ]
  },
  {
    id: 3,
    color: '#C6273F',
    fee: 23000,
    areas: [
      'Athi River Market', 'KMC', 'Makadara', 'Senior Staff',
      'Everest Park', 'Greatwall (Athi River)', 'Sunset Boulevard',
      'Crystal Rivers', 'Mua Hills', 'Kiasa (Makutano)',
      'Sabaki (Pick & Drop at Signature Mall)'
    ],
    pins: [
      { name: 'Athi River Market', x: 340, y: 285 },
      { name: 'Greatwall',         x: 320, y: 260 },
      { name: 'Crystal Rivers',    x: 305, y: 305 },
      { name: 'Signature Mall',    x: 265, y: 235 }
    ]
  },
  {
    id: 4,
    color: '#2D7D46',
    fee: 25000,
    areas: [
      'Machakos Town', 'Machakos Kithini', 'Katalembo', 'Kitengela EPZ'
    ],
    pins: [
      { name: 'Machakos Town', x: 690, y: 210 },
      { name: 'Katalembo',     x: 720, y: 250 },
      { name: 'Kitengela EPZ', x: 220, y: 400 }
    ]
  },
  {
    id: 5,
    color: '#C47A1B',
    fee: 29000,
    areas: [
      'Kitengela (Pick & Drop at Old Naivas Kitengela)'
    ],
    pins: [
      { name: 'Old Naivas Kitengela', x: 180, y: 380 }
    ]
  },
  {
    id: 6,
    color: '#0F6BA0',
    fee: 30000,
    areas: [
      'Syokimau (Pick & Drop at Gateway Mall and Shell Petrol Station, Katani)'
    ],
    pins: [
      { name: 'Gateway Mall, Syokimau',   x: 120, y: 260 },
      { name: 'Shell Petrol Stn, Katani', x: 150, y: 290 }
    ]
  }
];

const SCHOOL = { name: 'Lukenya Schools Campus', x: 500, y: 355 };

/* ── Carousel ─────────────────────────────────────────────── */
function initCarousel() {
  const track = document.querySelector('.tp-carousel-track');
  const slides = document.querySelectorAll('.tp-carousel-slide');
  const dots = document.querySelectorAll('.tp-carousel-dot');
  const prev = document.querySelector('.tp-carousel-btn.prev');
  const next = document.querySelector('.tp-carousel-btn.next');
  if (!track || !slides.length) return;

  let i = 0, timer;
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
  };
  const start = () => { timer = setInterval(() => go(i + 1), 5500); };
  const restart = () => { clearInterval(timer); start(); };

  prev?.addEventListener('click', () => { go(i - 1); restart(); });
  next?.addEventListener('click', () => { go(i + 1); restart(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); restart(); }));
  go(0); start();
}

/* ── Zone cards ───────────────────────────────────────────── */
function renderZoneCards(filterText = '') {
  const wrap = document.getElementById('tp-zones');
  if (!wrap) return;
  const q = filterText.trim().toLowerCase();

  wrap.innerHTML = ZONES.map(z => {
    const matched = !q || z.areas.some(a => a.toLowerCase().includes(q));
    if (!matched) return '';
    return `
    <article class="tp-zone-card" data-zone="${z.id}" style="--zone-color:${z.color}">
      <button class="tp-zone-head" aria-expanded="false">
        <span class="tp-zone-badge">Zone ${z.id}</span>
        <span class="tp-zone-fee">Ksh ${z.fee.toLocaleString()}<small>/term</small></span>
        <span class="tp-zone-chevron" aria-hidden="true">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
      </button>
      <div class="tp-zone-body">
        <p class="tp-zone-count">${z.areas.length} pickup point${z.areas.length > 1 ? 's' : ''}</p>
        <ul class="tp-zone-areas">
          ${z.areas.map(a => `<li>${highlight(a, q)}</li>`).join('')}
        </ul>
      </div>
    </article>`;
  }).join('') || `<p class="tp-empty">No pickup points match “${filterText}”.</p>`;

  wrap.querySelectorAll('.tp-zone-head').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.tp-zone-card');
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });
}

function highlight(text, q) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return text;
  return text.slice(0, i) + '<mark>' + text.slice(i, i + q.length) + '</mark>' + text.slice(i + q.length);
}

/* ── Filter chips ─────────────────────────────────────────── */
function initFilters() {
  const chips = document.querySelectorAll('.tp-chip');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    const val = c.dataset.zone;
    document.querySelectorAll('.tp-zone-card').forEach(card => {
      card.style.display = (val === 'all' || card.dataset.zone === val) ? '' : 'none';
    });
    // also filter map pins
    document.querySelectorAll('.tp-map-pin').forEach(p => {
      p.style.opacity = (val === 'all' || p.dataset.zone === val) ? '1' : '0.15';
    });
  }));

  const search = document.getElementById('tp-search');
  search?.addEventListener('input', e => renderZoneCards(e.target.value));
}

/* ── Interactive map ──────────────────────────────────────── */
function renderMap() {
  const svg = document.getElementById('tp-map');
  if (!svg) return;

  // background zone circles (soft halos) + pins
  const halos = ZONES.map(z => z.pins.map(p =>
    `<circle cx="${p.x}" cy="${p.y}" r="34" fill="${z.color}" opacity="0.08"/>`
  ).join('')).join('');

  const routes = ZONES.map(z => z.pins.map(p =>
    `<line x1="${SCHOOL.x}" y1="${SCHOOL.y}" x2="${p.x}" y2="${p.y}"
           stroke="${z.color}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.5"/>`
  ).join('')).join('');

  const pins = ZONES.map(z => z.pins.map(p => `
    <g class="tp-map-pin" data-zone="${z.id}"
       data-name="${p.name}" data-fee="${z.fee}"
       data-areas="${z.areas.join(' • ')}"
       transform="translate(${p.x} ${p.y})" style="cursor:pointer">
      <circle r="10" fill="${z.color}" stroke="#fff" stroke-width="2.5"/>
      <circle r="4"  fill="#fff"/>
    </g>`).join('')).join('');

  const school = `
    <g transform="translate(${SCHOOL.x} ${SCHOOL.y})">
      <circle r="18" fill="#241A3D" stroke="#fff" stroke-width="3"/>
      <text text-anchor="middle" y="4" fill="#fff" font-size="12" font-weight="700" font-family="Poppins">LS</text>
      <text text-anchor="middle" y="-26" fill="#241A3D" font-size="11" font-weight="700" font-family="Poppins">Lukenya Campus</text>
    </g>`;

  svg.innerHTML = `
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="#e8e6ed" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1000" height="600" fill="#FAF7F2"/>
    <rect width="1000" height="600" fill="url(#grid)"/>
    <text x="24" y="40" font-family="Poppins" font-size="14" fill="#6E7075" font-weight="600">
      Lukenya Schools — Transport Zone Overview
    </text>
    ${halos}
    ${routes}
    ${school}
    ${pins}
  `;

  // pan + zoom
  let scale = 1, tx = 0, ty = 0, dragging = false, sx = 0, sy = 0;
  const apply = () => { svg.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; };
  svg.style.transformOrigin = '0 0';
  svg.style.transition = 'transform .1s ease';
  const wrap = svg.parentElement;
  wrap.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.0015;
    scale = Math.min(3, Math.max(0.6, scale + delta));
    apply();
  }, { passive: false });
  wrap.addEventListener('pointerdown', (e) => { dragging = true; sx = e.clientX - tx; sy = e.clientY - ty; });
  window.addEventListener('pointerup', () => dragging = false);
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    tx = e.clientX - sx; ty = e.clientY - sy; apply();
  });
  document.getElementById('tp-zoom-in')?.addEventListener('click', () => { scale = Math.min(3, scale + 0.2); apply(); });
  document.getElementById('tp-zoom-out')?.addEventListener('click', () => { scale = Math.max(0.6, scale - 0.2); apply(); });
  document.getElementById('tp-zoom-reset')?.addEventListener('click', () => { scale = 1; tx = 0; ty = 0; apply(); });

  // pin popover
  const pop = document.getElementById('tp-map-pop');
  svg.querySelectorAll('.tp-map-pin').forEach(g => {
    g.addEventListener('click', (e) => {
      e.stopPropagation();
      const zid = g.dataset.zone;
      const fee = parseInt(g.dataset.fee).toLocaleString();
      const zone = ZONES.find(z => z.id == zid);
      pop.innerHTML = `
        <button class="tp-pop-close" aria-label="Close">✕</button>
        <span class="tp-pop-badge" style="background:${zone.color}">Zone ${zid}</span>
        <h4>${g.dataset.name}</h4>
        <p class="tp-pop-fee">Ksh ${fee} <small>per term</small></p>
        <p class="tp-pop-areas"><strong>Areas covered:</strong> ${zone.areas.join(' • ')}</p>`;
      pop.classList.add('open');
      pop.querySelector('.tp-pop-close').addEventListener('click', () => pop.classList.remove('open'));
    });
  });
  svg.addEventListener('click', () => pop.classList.remove('open'));
}

/* ── FAQ accordion ────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.tp-faq-item').forEach(item => {
    const q = item.querySelector('.tp-faq-q');
    q.addEventListener('click', () => {
      const open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open);
    });
  });
}

/* ── Boot ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  renderZoneCards();
  initFilters();
  renderMap();
  initFAQ();
});
