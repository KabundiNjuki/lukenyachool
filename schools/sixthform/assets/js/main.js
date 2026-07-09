/* =====================================================
   LUKENYA BRITISH CURRICULUM — SHARED JS
   ===================================================== */

'use strict';

// ---- Preloader ----
(function () {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 600);
  });
})();

// ---- Sticky header shrink on scroll ----
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ---- Active nav link ----
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') ||
        (path === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ---- Mobile nav ----
(function () {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.mobile-nav-overlay');
  if (!hamburger || !mobileNav) return;

  const open = () => {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    overlay && overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    overlay && overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? close() : open();
  });
  overlay && overlay.addEventListener('click', close);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

// ---- Hero slideshow ----
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  let current = 0;

  const advance = () => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  };

  slides[0].classList.add('active');
  setInterval(advance, 6000);
})();

// ---- Count-up numbers ----
function countUp(el) {
  const target = parseFloat(el.dataset.target || el.textContent);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 1600;
  const start = performance.now();

  const frame = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

(function () {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        countUp(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// ---- Hairline border draw-in effect ----
(function () {
  const frames = document.querySelectorAll('.hairline-frame');
  if (!frames.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('drawn'), 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  frames.forEach(f => observer.observe(f));
})();

// ---- Lightbox ----
(function () {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  const img = lightbox.querySelector('.lightbox-img');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  function openLightbox(src, alt) {
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { img.src = ''; }, 300);
  }

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lightbox || el.querySelector('img')?.src;
      const alt = el.dataset.alt || el.querySelector('img')?.alt;
      if (src) openLightbox(src, alt);
    });
  });

  closeBtn && closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  window.openLightbox = openLightbox;
})();

// ---- Marquee touch swipe ----
(function () {
  const track = document.querySelector('.marquee-track');
  if (!track) return;

  let touchStartX = 0;
  let paused = false;

  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    track.style.animationPlayState = 'paused';
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      // resume after swipe
      track.style.animationPlayState = 'running';
    } else {
      track.style.animationPlayState = 'running';
    }
  }, { passive: true });
})();

// ---- Academics sub-nav tabs ----
(function () {
  const tabs = document.querySelectorAll('.subnav-tab');
  if (!tabs.length) return;

  const OFFSET = 120;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = document.querySelector(tab.dataset.target);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // Highlight active tab on scroll
  const sections = Array.from(tabs).map(t => document.querySelector(t.dataset.target)).filter(Boolean);
  const onScroll = () => {
    let active = 0;
    sections.forEach((s, i) => {
      if (window.scrollY >= s.offsetTop - 150) active = i;
    });
    tabs.forEach((t, i) => t.classList.toggle('active', i === active));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ---- Filter tabs (activities + news) ----
(function () {
  document.querySelectorAll('.filter-tabs').forEach(tabGroup => {
    const tabs = tabGroup.querySelectorAll('.filter-tab');
    const filterable = tabGroup.dataset.filter;
    if (!filterable) return;

    const items = document.querySelectorAll('[data-filter-group="' + filterable + '"] [data-filter]');
    const sections = document.querySelectorAll('[data-filter-section="' + filterable + '"]');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const val = tab.dataset.tab;

        // Show/hide full sections (activities page)
        if (sections.length) {
          sections.forEach(s => {
            s.classList.toggle('visible', val === 'all' || s.dataset.filterSection === val || s.id === val);
          });
          return;
        }

        // Show/hide individual cards (news page)
        items.forEach(item => {
          const match = val === 'all' || item.dataset.filter === val;
          item.style.display = match ? '' : 'none';
        });
      });
    });

    // Show first tab by default
    if (tabs.length) tabs[0].click();
  });
})();

// ---- Activity section tabs (activities page alternate) ----
(function () {
  const activityTabs = document.querySelectorAll('[data-activity-tab]');
  if (!activityTabs.length) return;

  activityTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activityTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetId = tab.dataset.activityTab;
      document.querySelectorAll('.activity-section').forEach(s => {
        s.classList.toggle('visible', s.id === targetId);
      });
    });
  });

  activityTabs[0].click();
})();

// ---- Smooth scroll for in-page anchors (offset for sticky header) ----
(function () {
  const OFFSET = 100;
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ---- Form validation ----
(function () {
  const form = document.getElementById('admissionsForm');
  if (!form) return;

  const showError = (input, msg) => {
    const existing = input.parentElement.querySelector('.field-error');
    if (existing) existing.remove();
    const err = document.createElement('span');
    err.className = 'field-error';
    err.style.cssText = 'color:var(--lukenya-red);font-size:0.78rem;margin-top:4px;display:block';
    err.textContent = msg;
    input.parentElement.appendChild(err);
    input.style.borderColor = 'var(--lukenya-red)';
  };
  const clearError = (input) => {
    const err = input.parentElement.querySelector('.field-error');
    if (err) err.remove();
    input.style.borderColor = '';
  };

  form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(f => {
    f.addEventListener('input', () => clearError(f));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(f => {
      if (!f.value.trim()) {
        showError(f, 'This field is required.');
        valid = false;
      }
    });

    const email = form.querySelector('[type="email"]');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    }

    if (valid) {
      const success = document.getElementById('formSuccess');
      if (success) {
        form.style.display = 'none';
        success.style.display = 'block';
      }
    }
  });
})();

// ---- Parallax on CTA band ----
(function () {
  const band = document.querySelector('.admissions-cta');
  if (!band) return;

  const update = () => {
    const rect = band.getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    band.style.backgroundPositionY = (center * 0.08) + 'px';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// ---- Scroll-reveal fallback (if AOS not loaded) ----
(function () {
  if (window.AOS) return;
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => {
    el.classList.add('aos-init');
    observer.observe(el);
  });
})();
