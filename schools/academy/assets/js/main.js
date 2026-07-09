/* ============================================================
   LUKENYA ACADEMY — Shared JavaScript
   ============================================================ */

/* ---- Preloader — runs immediately, before DOMContentLoaded ---- */
(function () {
  const el = document.getElementById('preloader');
  if (!el) return;

  const SHOW_MIN = 1600;
  const start = Date.now();

  const hide = () => {
    const elapsed = Date.now() - start;
    const delay = Math.max(0, SHOW_MIN - elapsed);
    setTimeout(() => el.classList.add('hide'), delay);
  };

  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide, { once: true });
  }

  // Absolute hard cap — never stuck longer than 4s
  setTimeout(() => el.classList.add('hide'), 4000);
}());

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollReveal();
  initHeroSlideshow();
  initPageHeroSlideshow();
  initCountUp();
  initMarquees();
  initLightbox();
  initGalleryFilters();
  initForms();
  initSmoothScroll();
});

/* ---- Sticky Header shrink-on-scroll ---- */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
      header.style.setProperty('--header-h', '66px');
    } else {
      header.classList.remove('scrolled');
      header.style.setProperty('--header-h', '80px');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mark active nav link
  const links = header.querySelectorAll('.main-nav a, .mobile-nav a');
  const cur = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === cur || href === './' + cur || (cur === '' && href === 'index.html') ||
        (cur === 'index.html' && (href === './' || href === '/'))) {
      a.classList.add('active');
    }
  });
}

/* ---- Mobile Nav ---- */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ---- Scroll Reveal (IntersectionObserver) ---- */
function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => obs.observe(el));
}

/* ---- Hero Slideshow ---- */
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  let current = 0;
  const next = () => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  };
  setInterval(next, 6000);

  // Bounce-scroll chevron
  const chevron = document.querySelector('.hero-chevron');
  if (chevron) {
    chevron.addEventListener('click', () => {
      const target = document.querySelector('#about-stats, .stats-outer, .section');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ---- Page hero slideshow (subpages) ---- */
function initPageHeroSlideshow() {
  const slides = document.querySelectorAll('.page-hero-slide');
  if (!slides.length) return;
  let current = 0;
  const next = () => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  };
  setInterval(next, 5000);
}

/* ---- Count-up on scroll ---- */
function initCountUp() {
  const stats = document.querySelectorAll('[data-count]');
  if (!stats.length) return;

  const countUp = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        countUp(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  stats.forEach(el => obs.observe(el));
}

/* ---- Marquees (auto-scroll, pause-on-hover, touch-swipe, lightbox-trigger) ---- */
function initMarquees() {
  document.querySelectorAll('.marquee-outer').forEach(outer => {
    const track = outer.querySelector('.marquee-track');
    if (!track) return;

    outer.addEventListener('mouseenter', () => outer.classList.add('paused'));
    outer.addEventListener('mouseleave', () => outer.classList.remove('paused'));

    // Touch swipe
    let startX = 0;
    let scrollLeft = 0;
    outer.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
      outer.classList.add('paused');
    }, { passive: true });
    outer.addEventListener('touchend', () => {
      outer.classList.remove('paused');
    });

    // Click-to-lightbox on marquee items
    outer.querySelectorAll('.marquee-item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const cap = item.querySelector('.marquee-caption');
        if (img) openLightboxSingle(img.src, cap ? cap.textContent : '');
      });
    });
  });
}

/* ---- Lightbox ---- */
let lbImages = [];
let lbIndex  = 0;

function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  const lbImg   = lb.querySelector('.lb-img');
  const lbCap   = lb.querySelector('.lightbox-caption');
  const lbClose = lb.querySelector('.lightbox-close');
  const lbPrev  = lb.querySelector('.lightbox-prev');
  const lbNext  = lb.querySelector('.lightbox-next');

  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  const show  = (i) => {
    if (!lbImages.length) return;
    lbIndex = (i + lbImages.length) % lbImages.length;
    lbImg.src = lbImages[lbIndex].src;
    if (lbCap) lbCap.textContent = lbImages[lbIndex].alt || '';
  };

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click',  () => show(lbIndex - 1));
  lbNext.addEventListener('click',  () => show(lbIndex + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   show(lbIndex - 1);
    if (e.key === 'ArrowRight')  show(lbIndex + 1);
  });

  // Touch swipe in lightbox
  let lbTouchX = 0;
  lb.addEventListener('touchstart', e => { lbTouchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 50) show(dx < 0 ? lbIndex + 1 : lbIndex - 1);
  });

  // Attach to all [data-lightbox] items
  document.querySelectorAll('[data-lightbox]').forEach(group => {
    group.querySelectorAll('img[data-src], img[src]').forEach(img => {
      img.style.cursor = 'pointer';
    });
  });

  // Gallery items
  document.querySelectorAll('[data-lb-open]').forEach(el => {
    el.addEventListener('click', () => {
      const container = el.closest('[data-lightbox-group]');
      if (container) {
        lbImages = Array.from(container.querySelectorAll('[data-lb-open] img')).map(i => ({ src: i.src, alt: i.alt }));
        const idx = Array.from(container.querySelectorAll('[data-lb-open]')).indexOf(el);
        lbIndex = idx;
      } else {
        lbImages = [{ src: el.querySelector('img').src, alt: el.querySelector('img').alt }];
        lbIndex = 0;
      }
      lbImg.src = lbImages[lbIndex].src;
      if (lbCap) lbCap.textContent = lbImages[lbIndex].alt || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

function openLightboxSingle(src, caption) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lbImages = [{ src, alt: caption }];
  lbIndex  = 0;
  const lbImg = lb.querySelector('.lb-img');
  const lbCap = lb.querySelector('.lightbox-caption');
  if (lbImg) lbImg.src = src;
  if (lbCap) lbCap.textContent = caption;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ---- Gallery filters ---- */
function initGalleryFilters() {
  const btns = document.querySelectorAll('.gallery-filter-btn');
  const items = document.querySelectorAll('.gallery-masonry-item');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter || 'all';

      items.forEach(item => {
        const cats = (item.dataset.cat || '').split(',');
        const show = filter === 'all' || cats.includes(filter);
        item.classList.toggle('hidden', !show);
      });

      // Rebuild lightbox set for visible items
      const visible = Array.from(items).filter(i => !i.classList.contains('hidden'));
      lbImages = visible.map(i => {
        const img = i.querySelector('img');
        return { src: img ? img.src : '', alt: img ? img.alt : '' };
      });
    });
  });

  // Init lightbox set with all items
  lbImages = Array.from(items).map(item => {
    const img = item.querySelector('img');
    return { src: img ? img.src : '', alt: img ? img.alt : '' };
  });
}

/* ---- Form Validation ---- */
function initForms() {
  document.querySelectorAll('.js-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[required]').forEach(field => {
        const group = field.closest('.form-group');
        if (!group) return;
        if (!field.value.trim()) {
          group.classList.add('has-error');
          valid = false;
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          group.classList.add('has-error');
          valid = false;
        } else {
          group.classList.remove('has-error');
        }

        field.addEventListener('input', () => {
          if (field.value.trim()) group.classList.remove('has-error');
        }, { once: false });
      });

      if (valid) {
        const success = form.closest('.enquiry-form')?.querySelector('.form-success') ||
                        form.parentElement?.querySelector('.form-success');
        if (success) {
          form.style.display = 'none';
          success.classList.add('show');
        }
      }
    });
  });
}

/* ---- Smooth scroll offset for sticky header ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
      const y = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}
