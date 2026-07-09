/* ============================================================
   LUKENYA UNIVERSITY — SHARED JAVASCRIPT
   Vanilla ES6+. No dependencies. No build step.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- IMAGE MANIFEST ---------- */
  var IMG = {
    maincampus: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/maincampus.jpg?updatedAt=1783075632297',
    maingate: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20uni%20maingate.jpg?updatedAt=1783075630829',
    registration: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/registration.jpg?updatedAt=1783075633669',
    registration2: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/registration%20(2).jpg?updatedAt=1783075637869',
    registration3: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/registration%20(3).jpg?updatedAt=1783075630512',
    graduation1: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20uni%20graduation%201.jpg?updatedAt=1783075644287',
    graduation2: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/Lukenya%20uni%20graduation%202.jpg?updatedAt=1783075642764',
    m1: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(1).jpg?updatedAt=1783077278090',
    m2: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(2).jpg?updatedAt=1783077276713',
    m3: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(3).jpg?updatedAt=1783077276747',
    m4: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(4).jpg?updatedAt=1783077276776',
    m5: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(5).jpg?updatedAt=1783077276548',
    m6: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(6).jpg?updatedAt=1783077277578',
    m7: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(7).jpg?updatedAt=1783077273937',
    m8: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(8).jpg?updatedAt=1783077275474',
    m9: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(9).jpg?updatedAt=1783077275507',
    m10: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(10).jpg?updatedAt=1783077273823',
    m11: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(11).jpg?updatedAt=1783077276090',
    m12: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(12).jpg?updatedAt=1783077273862',
    m13: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/lukenya%20university%20marathon%20batch%20(13).jpg?updatedAt=1783077274991',
  };

  /* ---------- PRELOADER ---------- */
  window.addEventListener('load', function () {
    var pl = document.getElementById('preloader');
    if (pl) {
      setTimeout(function () { pl.classList.add('hidden'); }, 800);
    }
  });

  /* ---------- HEADER SHRINK ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 40) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- MOBILE NAV ---------- */
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobileNav');
  var mobileClose = document.getElementById('mobileClose');
  var mobileOverlay = document.getElementById('mobileOverlay');

  function openMobile() {
    if (mobileNav) { mobileNav.classList.add('open'); document.body.style.overflow = 'hidden'; }
  }
  function closeMobile() {
    if (mobileNav) { mobileNav.classList.remove('open'); document.body.style.overflow = ''; }
  }
  if (hamburger) hamburger.addEventListener('click', openMobile);
  if (mobileClose) mobileClose.addEventListener('click', closeMobile);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobile);

  /* ---------- SCROLL REVEAL ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || els.length === 0) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- SUN-RAY ACCENT REVEAL ---------- */
  function initSunRays() {
    var rays = document.querySelectorAll('.sun-rays');
    if (!('IntersectionObserver' in window) || rays.length === 0) {
      rays.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    rays.forEach(function (el) { io.observe(el); });
  }

  /* ---------- COUNT-UP STATS ---------- */
  function initCountUp() {
    var stats = document.querySelectorAll('[data-count]');
    if (!('IntersectionObserver' in window) || stats.length === 0) {
      stats.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var started = el.getAttribute('data-started');
        if (started) return;
        el.setAttribute('data-started', '1');
        var duration = 1800;
        var start = performance.now();
        function tick(now) {
          var p = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    stats.forEach(function (el) { io.observe(el); });
  }

  /* ---------- HERO SLIDESHOW ---------- */
  function initHeroSlideshow() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var slides = hero.querySelectorAll('.hero-slide');
    var dots = hero.querySelectorAll('.hero-dot');
    var prev = hero.querySelector('.hero-prev');
    var next = hero.querySelector('.hero-next');
    if (slides.length === 0) return;
    var current = 0;
    var timer = null;

    function show(idx) {
      slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
      current = idx;
    }
    function nextSlide() { show((current + 1) % slides.length); }
    function prevSlide() { show((current - 1 + slides.length) % slides.length); }
    function startTimer() { timer = setInterval(nextSlide, 6500); }
    function resetTimer() { clearInterval(timer); startTimer(); }

    if (next) next.addEventListener('click', function () { nextSlide(); resetTimer(); });
    if (prev) prev.addEventListener('click', function () { prevSlide(); resetTimer(); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); resetTimer(); }); });

    // Keyboard
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { nextSlide(); resetTimer(); }
      if (e.key === 'ArrowLeft') { prevSlide(); resetTimer(); }
    });

    startTimer();

    // Trigger entrance animation
    setTimeout(function () { hero.classList.add('hero-loaded'); }, 100);
  }

  /* ---------- GALLERY MARQUEE + LIGHTBOX ---------- */
  function initGallery() {
    var track = document.querySelector('.marquee-track');
    if (!track) return;
    var items = track.querySelectorAll('.marquee-item');
    if (items.length === 0) return;

    var images = Array.prototype.map.call(items, function (el) {
      var img = el.querySelector('img');
      return img ? img.src : '';
    });

    var lightbox = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightboxImg');
    var lbClose = document.getElementById('lightboxClose');
    var lbPrev = document.getElementById('lightboxPrev');
    var lbNext = document.getElementById('lightboxNext');
    var lbCounter = document.getElementById('lightboxCounter');
    var currentLb = 0;

    function openLb(idx) {
      if (!lightbox) return;
      currentLb = idx;
      updateLb();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLb() {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    function updateLb() {
      if (!lbImg) return;
      lbImg.src = images[currentLb];
      if (lbCounter) lbCounter.textContent = (currentLb + 1) + ' / ' + images.length;
    }
    function stepLb(dir) {
      currentLb = (currentLb + dir + images.length) % images.length;
      updateLb();
    }

    items.forEach(function (el, i) {
      el.addEventListener('click', function () { openLb(i); });
    });
    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', function () { stepLb(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { stepLb(1); });
    if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') stepLb(1);
      if (e.key === 'ArrowLeft') stepLb(-1);
    });

    // Touch swipe on marquee
    var touchStartX = 0;
    var touchEndX = 0;
    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      var delta = touchEndX - touchStartX;
      if (Math.abs(delta) > 50) {
        var computed = window.getComputedStyle(track);
        var matrix = new DOMMatrix(computed.transform);
        track.style.animationPlayState = 'paused';
        track.style.transform = 'translateX(' + (matrix.m41 + delta * 0.5) + 'px)';
        setTimeout(function () {
          track.style.animationPlayState = '';
          track.style.transform = '';
        }, 300);
      }
    }, { passive: true });
  }

  /* ---------- FILTER TABS ---------- */
  function initFilterTabs() {
    var tabGroups = document.querySelectorAll('[data-filter-group]');
    tabGroups.forEach(function (group) {
      var tabs = group.querySelectorAll('.filter-tab');
      var targetSel = group.getAttribute('data-filter-target');
      if (!targetSel) return;
      var items = document.querySelectorAll(targetSel + ' [data-category]');

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var filter = tab.getAttribute('data-filter');
          tabs.forEach(function (t) { t.classList.remove('active'); });
          tab.classList.add('active');
          items.forEach(function (item) {
            var cat = item.getAttribute('data-category');
            if (filter === 'all' || cat === filter) {
              item.style.display = '';
            } else {
              item.style.display = 'none';
            }
          });
        });
      });
    });
  }

  /* ---------- FAQ ACCORDION ---------- */
  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item, i) {
      var q = item.querySelector('.faq-question');
      if (!q) return;
      // Open first item by default
      if (i === 0) item.classList.add('open');
      q.addEventListener('click', function () {
        item.classList.toggle('open');
      });
    });
  }

  /* ---------- FORM VALIDATION ---------- */
  function initForms() {
    var forms = document.querySelectorAll('[data-validate]');
    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;
        var fields = form.querySelectorAll('[data-required]');
        fields.forEach(function (field) {
          var errEl = field.parentElement.querySelector('.form-error');
          if (!errEl) errEl = field.closest('.form-group').querySelector('.form-error');
          var val = field.value.trim();
          var isEmail = field.getAttribute('type') === 'email';
          var ok = val.length > 0;
          if (ok && isEmail) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          if (ok && field.tagName === 'SELECT') ok = val !== '';
          if (!ok) {
            valid = false;
            field.style.borderColor = 'var(--lukenya-red)';
            if (errEl) {
              if (isEmail && val.length > 0) errEl.textContent = 'Please enter a valid email address.';
              else errEl.textContent = 'This field is required.';
              errEl.style.display = 'block';
            }
          } else {
            field.style.borderColor = '';
            if (errEl) errEl.style.display = 'none';
          }
        });
        if (valid) {
          var success = form.getAttribute('data-success');
          if (success) {
            var target = document.getElementById(success);
            if (target) {
              form.classList.add('hide');
              target.classList.remove('hide');
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
        }
      });

      // Clear error on input
      var fields = form.querySelectorAll('[data-required]');
      fields.forEach(function (field) {
        field.addEventListener('input', function () {
          field.style.borderColor = '';
          var errEl = field.parentElement.querySelector('.form-error');
          if (!errEl) errEl = field.closest('.form-group').querySelector('.form-error');
          if (errEl) errEl.style.display = 'none';
        });
      });
    });
  }

  /* ---------- SMOOTH SCROLL WITH OFFSET ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var headerH = header ? header.offsetHeight : 80;
        var top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ---------- ACTIVE NAV LINK ---------- */
  function setActiveNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    var navLinks = document.querySelectorAll('.main-nav a, .mobile-links a');
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ---------- INIT ALL ---------- */
  function initAll() {
    initReveal();
    initSunRays();
    initCountUp();
    initHeroSlideshow();
    initGallery();
    initFilterTabs();
    initFaq();
    initForms();
    initSmoothScroll();
    setActiveNav();
  }

  document.addEventListener('DOMContentLoaded', initAll);
  // Re-init after shared header/footer are injected
  document.addEventListener('lu:includes-ready', initAll);

  // Expose image manifest for pages that need it
  window.LU_IMAGES = IMG;
})();
