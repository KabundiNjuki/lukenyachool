/* ================================================================
   School Image Slider — reusable class
   ================================================================ */
export class SchoolSlider {
  constructor(wrap) {
    this.wrap    = wrap;
    this.images  = JSON.parse(wrap.dataset.images || '[]');
    this.current = 0;
    this.timer   = null;
    this.touchSX = 0;
    this.id      = wrap.dataset.sliderId || `slider-${Math.random().toString(36).slice(2, 7)}`;
    wrap.dataset.sliderId = this.id;
    this.render();
    this.bind();
    this.goTo(0, false);
    this.startAuto();
  }

  render() {
    const frames = this.images.map((img, i) => `
      <div class="slider-frame">
        <img src="${img.src}" alt="${img.alt || ''}" ${i > 2 ? 'loading="lazy"' : ''}>
      </div>`).join('');

    const thumbs = this.images.map((img, i) => `
      <div class="slider-thumb" data-idx="${i}">
        <img src="${img.src}" alt="${img.alt || ''}" loading="lazy">
      </div>`).join('');

    this.wrap.innerHTML = `
      <div class="slider-main" id="sm-${this.id}">
        <div class="slider-stage">${frames}</div>
        <button class="slider-btn prev" aria-label="Previous slide">&#8249;</button>
        <button class="slider-btn next" aria-label="Next slide">&#8250;</button>
        <div class="slider-counter" id="sc-${this.id}"></div>
      </div>
      <div class="slider-thumbs" id="st-${this.id}">${thumbs}</div>`;
  }

  bind() {
    const mainEl  = document.getElementById(`sm-${this.id}`);
    const thumbEl = document.getElementById(`st-${this.id}`);

    mainEl.querySelector('.prev').addEventListener('click', e => { e.stopPropagation(); this.goTo(this.current - 1); this.restart(); });
    mainEl.querySelector('.next').addEventListener('click', e => { e.stopPropagation(); this.goTo(this.current + 1); this.restart(); });

    mainEl.addEventListener('click', e => {
      if (!e.target.closest('.slider-btn')) this.openLightbox();
    });

    thumbEl.querySelectorAll('.slider-thumb').forEach(t => {
      t.addEventListener('click', () => { this.goTo(parseInt(t.dataset.idx)); this.restart(); });
    });

    mainEl.addEventListener('touchstart', e => { this.touchSX = e.touches[0].clientX; }, { passive: true });
    mainEl.addEventListener('touchend', e => {
      const delta = this.touchSX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 40) { this.goTo(this.current + (delta > 0 ? 1 : -1)); this.restart(); }
    });

    mainEl.addEventListener('mouseenter', () => clearInterval(this.timer));
    mainEl.addEventListener('mouseleave', () => this.startAuto());

    document.addEventListener('keydown', e => {
      if (document.getElementById('school-lightbox')?.classList.contains('open')) return;
      if (!this.isInView()) return;
      if (e.key === 'ArrowLeft') { this.goTo(this.current - 1); this.restart(); }
      if (e.key === 'ArrowRight') { this.goTo(this.current + 1); this.restart(); }
    });
  }

  isInView() {
    const r = this.wrap.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }

  goTo(idx, animate = true) {
    const n      = this.images.length;
    this.current = ((idx % n) + n) % n;
    const stage  = this.wrap.querySelector('.slider-stage');
    const counter = document.getElementById(`sc-${this.id}`);
    const thumbEl = document.getElementById(`st-${this.id}`);

    if (!stage) return;
    stage.style.transition = animate ? 'transform .5s ease-in-out' : 'none';
    stage.style.transform  = `translateX(-${this.current * 100}%)`;

    if (counter) counter.textContent = `${this.current + 1} / ${n}`;

    thumbEl?.querySelectorAll('.slider-thumb').forEach((t, i) => {
      t.classList.toggle('active', i === this.current);
    });

    const activeThumb = thumbEl?.children[this.current];
    activeThumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

    /* Lazy load neighbours */
    const frames = this.wrap.querySelectorAll('.slider-frame img');
    [-1, 0, 1, 2].forEach(offset => {
      const img = frames[(((this.current + offset) % n) + n) % n];
      if (img?.getAttribute('loading') === 'lazy') img.setAttribute('loading', 'eager');
    });
  }

  startAuto() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.goTo(this.current + 1), 5000);
  }

  restart() { this.startAuto(); }

  openLightbox() {
    let lb = document.getElementById('school-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'school-lightbox';
      lb.className = 'lightbox';
      lb.innerHTML = `
        <div class="lightbox-inner">
          <button class="lightbox-close" id="slb-close">&#x2715;</button>
          <img class="lightbox-img" id="slb-img" src="" alt="">
          <div class="lightbox-controls">
            <button class="lightbox-ctrl-btn" id="slb-prev">&#8592;</button>
            <span id="slb-counter" style="color:rgba(255,255,255,.7)"></span>
            <button class="lightbox-ctrl-btn" id="slb-next">&#8594;</button>
          </div>
        </div>`;
      document.body.appendChild(lb);
    }

    const lbImg  = document.getElementById('slb-img');
    const lbCnt  = document.getElementById('slb-counter');
    const close  = document.getElementById('slb-close');
    const prev   = document.getElementById('slb-prev');
    const next   = document.getElementById('slb-next');
    const imgs   = this.images;
    let lbIdx    = this.current;

    const show = idx => {
      lbIdx = ((idx % imgs.length) + imgs.length) % imgs.length;
      lbImg.src = imgs[lbIdx].src;
      lbImg.alt = imgs[lbIdx].alt || '';
      lbCnt.textContent = `${lbIdx + 1} / ${imgs.length}`;
    };

    const closeLb = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    };

    show(this.current);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';

    close.onclick = closeLb;
    prev.onclick  = () => show(lbIdx - 1);
    next.onclick  = () => show(lbIdx + 1);
    lb.onclick    = e => { if (e.target === lb) closeLb(); };

    const kh = e => {
      if (!lb.classList.contains('open')) return document.removeEventListener('keydown', kh);
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(lbIdx - 1);
      if (e.key === 'ArrowRight') show(lbIdx + 1);
    };
    document.addEventListener('keydown', kh);
  }
}

export function initAllSliders() {
  document.querySelectorAll('.slider-wrap[data-images]').forEach((wrap, i) => {
    if (!wrap.dataset.sliderId) wrap.dataset.sliderId = `s${i}`;
    new SchoolSlider(wrap);
  });
}
