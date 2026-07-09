/* ================================================================
   THE LUKENYA SCHOOLS — Main JavaScript
   ================================================================ */

import { buildHeader, buildFooter, buildPreloader } from './components.js';
import { initAllSliders } from './slider.js';

/* ── Init ────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectShell();
  initPreloader();
  initStickyHeader();
  initMobileNav();
  highlightActiveNav();
  initHero();
  initCountUp();
  initScrollReveal();
  initParallax();
  initTestimonials();
  initGalleryLightbox();
  initSchoolSliders();
  initNewsTabs();
  initContactForm();
  initAdmissionsForm();
  initSmoothScroll();
});

/* ── Shell Injection ─────────────────────────────────────────────── */
function injectShell() {
  const headerMount = document.getElementById('header-mount');
  const footerMount = document.getElementById('footer-mount');
  const preloaderMount = document.getElementById('preloader-mount');

  if (preloaderMount) preloaderMount.innerHTML = buildPreloader();
  if (headerMount) headerMount.innerHTML = buildHeader();
  if (footerMount) footerMount.innerHTML = buildFooter();
}

/* ── Preloader ───────────────────────────────────────────────────── */
function initPreloader() {
  const pl = document.getElementById('preloader');
  if (!pl) return;
  const hide = () => {
    pl.classList.add('hidden');
    setTimeout(() => pl.remove(), 600);
  };
  if (document.readyState === 'complete') {
    setTimeout(hide, 300);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 300));
    setTimeout(hide, 2000);
  }
}

/* ── Sticky Header ───────────────────────────────────────────────── */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile Nav ──────────────────────────────────────────────────── */
function initMobileNav() {
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const overlay    = document.getElementById('mobile-overlay');
  const closeBtn   = document.getElementById('mobile-close');
  const schoolsTgl = document.getElementById('mobile-schools-toggle');
  const schoolsSub = document.getElementById('mobile-schools-sub');
  if (!hamburger || !mobileNav) return;

  const openNav = () => {
    mobileNav.classList.add('open');
    overlay.classList.add('visible');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeNav = () => {
    mobileNav.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', openNav);
  closeBtn?.addEventListener('click', closeNav);
  overlay.addEventListener('click', closeNav);

  schoolsTgl?.addEventListener('click', () => {
    schoolsTgl.classList.toggle('open');
    schoolsSub.classList.toggle('open');
  });
}

/* ── Active Nav Link ─────────────────────────────────────────────── */
function highlightActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    const match = href === path || (path.endsWith('/') && href === '/index.html') ||
      (path === '/' && href === '/index.html') ||
      (path.includes(href) && href !== '/index.html');
    if (match) a.classList.add('active');
  });
}

/* ── Hero Slideshow ──────────────────────────────────────────────── */
function initHero() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  const goTo = (idx) => {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    goTo(i);
    restart();
  }));

  const start = () => { timer = setInterval(() => goTo(current + 1), 6000); };
  const restart = () => { clearInterval(timer); start(); };

  slides[0].classList.add('active');
  dots[0]?.classList.add('active');
  start();
}

/* ── Count-Up ────────────────────────────────────────────────────── */
function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;

  const animate = (el) => {
    const target   = parseFloat(el.dataset.count);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = Math.round(ease * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .5 });

  els.forEach(el => obs.observe(el));
}

/* ── Scroll Reveal ───────────────────────────────────────────────── */
function initScrollReveal() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-left { opacity: 0; transform: translateX(-40px); transition: opacity .6s ease, transform .6s ease; }
    .reveal-left.visible { opacity: 1; transform: translateX(0); }
    .reveal-right { opacity: 0; transform: translateX(40px); transition: opacity .6s ease, transform .6s ease; }
    .reveal-right.visible { opacity: 1; transform: translateX(0); }
  `;
  document.head.appendChild(style);

  const selectors = '.reveal, .reveal-left, .reveal-right, [data-aos]';
  const els = document.querySelectorAll(selectors);

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.delay || e.target.dataset.aosDelay || 0;
        setTimeout(() => {
          e.target.classList.add('visible');
          if (e.target.dataset.aos) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'none';
          }
        }, parseInt(delay));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => {
    if (el.dataset.aos) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity .6s ease, transform .6s ease`;
    }
    obs.observe(el);
  });
}

/* ── Parallax CTA Band ───────────────────────────────────────────── */
function initParallax() {
  const bg = document.querySelector('.cta-band-bg');
  if (!bg) return;
  const band = bg.closest('.cta-band');
  window.addEventListener('scroll', () => {
    const rect = band.getBoundingClientRect();
    const vy = rect.top * 0.25;
    bg.style.transform = `translateY(${vy}px)`;
  }, { passive: true });
}

/* ── Testimonials Carousel ───────────────────────────────────────── */
function initTestimonials() {
  const track  = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots   = document.querySelectorAll('.testimonial-dot');
  const prev   = document.getElementById('testimonial-prev');
  const next   = document.getElementById('testimonial-next');
  if (!track || !slides.length) return;

  let current = 0;
  let timer;

  const goTo = (idx) => {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  };

  prev?.addEventListener('click', () => { goTo(current - 1); restart(); });
  next?.addEventListener('click', () => { goTo(current + 1); restart(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); restart(); }));

  const start = () => { timer = setInterval(() => goTo(current + 1), 7000); };
  const restart = () => { clearInterval(timer); start(); };

  track.closest('.testimonials-section')?.addEventListener('mouseenter', () => clearInterval(timer));
  track.closest('.testimonials-section')?.addEventListener('mouseleave', start);

  goTo(0);
  start();
}

/* ── Gallery Marquee Lightbox ────────────────────────────────────── */
function initGalleryLightbox() {
  const imgs = document.querySelectorAll('.gallery-img:not([aria-hidden])');
  if (!imgs.length) return;

  let lightbox = document.getElementById('gallery-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'gallery-lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox-inner">
        <button class="lightbox-close" id="lb-close">✕</button>
        <img class="lightbox-img" id="lb-img" src="" alt="">
        <div class="lightbox-controls">
          <button class="lightbox-ctrl-btn" id="lb-prev">←</button>
          <span id="lb-counter"></span>
          <button class="lightbox-ctrl-btn" id="lb-next">→</button>
        </div>
      </div>`;
    document.body.appendChild(lightbox);
  }

  const allImgs = [...imgs];
  let current = 0;

  const lbImg     = document.getElementById('lb-img');
  const lbCounter = document.getElementById('lb-counter');
  const lbClose   = document.getElementById('lb-close');
  const lbPrev    = document.getElementById('lb-prev');
  const lbNext    = document.getElementById('lb-next');

  const show = (idx) => {
    current = (idx + allImgs.length) % allImgs.length;
    lbImg.src = allImgs[current].src;
    lbImg.alt = allImgs[current].alt;
    lbCounter.textContent = `${current + 1} / ${allImgs.length}`;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  imgs.forEach((img, i) => img.addEventListener('click', () => show(i)));
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', () => show(current - 1));
  lbNext.addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

/* ── School Image Sliders ────────────────────────────────────────── */
function initSchoolSliders() {
  initAllSliders();
}

/* ── News Tabs Filter ────────────────────────────────────────────── */
function initNewsTabs() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.news-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.school === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

/* ── School Tabs (schools.html) ──────────────────────────────────── */
function initSchoolTabsNav() {
  const btns = document.querySelectorAll('.school-tab-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        const headerH = document.getElementById('site-header')?.offsetHeight || 80;
        const tabsH   = document.querySelector('.school-tabs')?.offsetHeight || 50;
        const y       = target.getBoundingClientRect().top + window.scrollY - headerH - tabsH - 16;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });
}

/* ── Contact Form ────────────────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(form)) showSuccess(form, 'Thank you! We\'ll be in touch shortly.');
  });
}

/* ── Admissions Form ─────────────────────────────────────────────── */
function initAdmissionsForm() {
  const form = document.getElementById('admissions-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(form)) showSuccess(form, 'Thank you for your enquiry! Our admissions team will contact you within 2 business days.');
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(el => {
    if (!el.value.trim()) {
      el.style.borderColor = 'var(--lukenya-red)';
      valid = false;
    } else {
      el.style.borderColor = '';
    }
  });
  return valid;
}

function showSuccess(form, msg) {
  const div = document.createElement('div');
  div.style.cssText = `background:var(--lukenya-purple);color:#fff;padding:16px 20px;border-radius:10px;font-family:var(--font-heading);font-weight:600;margin-top:16px;`;
  div.textContent = msg;
  form.appendChild(div);
  form.querySelectorAll('input,select,textarea').forEach(el => el.value = '');
}

/* ── Smooth Scroll with header offset ───────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const headerH = document.getElementById('site-header')?.offsetHeight || 80;
      const y = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

/* Export for pages that call specific init functions */
export { initSchoolTabsNav };
