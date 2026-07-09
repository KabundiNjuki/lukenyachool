/* ============================================================
   LUKENYA BOYS HIGH SCHOOL — Shared JS
   ============================================================ */

(function () {
  'use strict';

  /* ---- Preloader ---- */
  function initPreloader() {
    const pre = document.querySelector('.preloader');
    if (!pre) return;
    setTimeout(() => pre.classList.add('hidden'), 1000);
  }

  /* ---- Sticky header ---- */
  function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile nav ---- */
  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('mobile-overlay');
    const closeBtn = document.getElementById('mobile-close');
    if (!hamburger || !mobileNav) return;

    function openNav() {
      mobileNav.classList.add('open');
      overlay.style.display = 'block';
      setTimeout(() => overlay.classList.add('open'), 10);
      document.body.style.overflow = 'hidden';
    }
    function closeNav() {
      mobileNav.classList.remove('open');
      overlay.classList.remove('open');
      setTimeout(() => { overlay.style.display = 'none'; }, 300);
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', openNav);
    closeBtn && closeBtn.addEventListener('click', closeNav);
    overlay && overlay.addEventListener('click', closeNav);
  }

  /* ---- Hero slideshow ---- */
  function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (!slides.length) return;

    let current = 0;
    let timer = null;

    function goTo(idx) {
      slides[current].classList.remove('active');
      dots[current] && dots[current].classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current] && dots[current].classList.add('active');
    }

    function next() { goTo(current + 1); }

    slides[0].classList.add('active');
    dots[0] && dots[0].classList.add('active');

    timer = setInterval(next, 6000);

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        clearInterval(timer);
        goTo(i);
        timer = setInterval(next, 6000);
      });
    });
  }

  /* ---- Count-up stats ---- */
  function initCountUp() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    if (!stats.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 1800;
        const start = performance.now();
        const isFloat = String(target).includes('.');

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.floor(value)) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    stats.forEach(s => observer.observe(s));
  }

  /* ---- Scroll reveal ---- */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  }

  /* ---- Timeline reveal ---- */
  function initTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach(item => observer.observe(item));
  }

  /* ---- Gallery marquee touch support ---- */
  function initMarqueeTouch() {
    const wrap = document.querySelector('.gallery-marquee-wrap');
    const track = document.querySelector('.gallery-marquee');
    if (!wrap || !track) return;

    let startX = 0, scrollLeft = 0, isDragging = false;

    wrap.addEventListener('touchstart', e => {
      startX = e.touches[0].pageX;
      isDragging = true;
    }, { passive: true });

    wrap.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const delta = startX - e.touches[0].pageX;
      if (Math.abs(delta) > 5) {
        track.style.animationPlayState = 'paused';
      }
    }, { passive: true });

    wrap.addEventListener('touchend', () => {
      isDragging = false;
      setTimeout(() => { track.style.animationPlayState = 'running'; }, 1200);
    });
  }

  /* ---- Lightbox ---- */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbClose = document.getElementById('lightbox-close');
    if (!lightbox || !lbImg) return;

    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        lbImg.src = el.dataset.lightbox;
        lbImg.alt = el.querySelector('img')?.alt || '';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function close() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      lbImg.src = '';
    }

    lbClose && lbClose.addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---- Activity / News filter tabs ---- */
  function initFilterTabs() {
    const tabs = document.querySelectorAll('.filter-tab');
    if (!tabs.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const group = tab.closest('.filter-tabs');
        group.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const target = tab.dataset.filter;
        document.querySelectorAll('.activities-section, .news-section').forEach(section => {
          if (target === 'all' || section.dataset.category === target) {
            section.classList.add('active');
          } else {
            section.classList.remove('active');
          }
        });

        document.querySelectorAll('.news-card[data-category]').forEach(card => {
          if (target === 'all' || card.dataset.category === target) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---- Form validation ---- */
  function initFormValidation() {
    const form = document.getElementById('admissions-form');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('invalid');
          valid = false;
        } else {
          field.classList.remove('invalid');
        }
      });

      const email = form.querySelector('[type="email"]');
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('invalid');
        valid = false;
      }

      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        const orig = btn.textContent;
        btn.textContent = 'Submitted! We will be in touch.';
        btn.disabled = true;
        btn.style.background = '#27ae60';
        setTimeout(() => {
          btn.textContent = orig;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 4000);
      }
    });

    form.querySelectorAll('.form-control').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('invalid'));
    });
  }

  /* ---- Contact form ---- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) { field.classList.add('invalid'); valid = false; }
        else field.classList.remove('invalid');
      });
      if (!valid) return;
      const btn = form.querySelector('[type="submit"]');
      btn.textContent = 'Message Sent!';
      btn.disabled = true;
      btn.style.background = '#27ae60';
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.disabled = false;
        btn.style.background = '';
        form.reset();
      }, 4000);
    });
  }

  /* ---- Smooth scroll offset (accounts for sticky nav) ---- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const id = link.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const offset = document.getElementById('site-header')?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ---- Parallax bands ---- */
  function initParallax() {
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (!parallaxEls.length) return;
    function onScroll() {
      parallaxEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (window.innerHeight / 2 - center) * 0.18;
        const bg = el.querySelector('.boarding-bg, .admissions-cta-bg') || el;
        if (bg.style !== undefined) bg.style.transform = `translateY(${offset}px)`;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Init all ---- */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initStickyHeader();
    initMobileNav();
    initHeroSlideshow();
    initCountUp();
    initScrollReveal();
    initTimeline();
    initMarqueeTouch();
    initLightbox();
    initFilterTabs();
    initFormValidation();
    initContactForm();
    initSmoothScroll();
    initParallax();
  });
})();
