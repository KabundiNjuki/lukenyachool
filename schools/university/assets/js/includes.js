/* ============================================================
   LUKENYA UNIVERSITY — SHARED HEADER & FOOTER INJECTOR
   Injects the header and footer HTML into every page so the
   markup doesn't have to be duplicated across 8 files.
   ============================================================ */

(function () {
  'use strict';

  var NAV = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'schools.html', label: 'Schools &amp; Programs' },
    { href: 'admissions.html', label: 'Admissions' },
    { href: 'campus-life.html', label: 'Campus Life' },
    { href: 'research.html', label: 'Research' },
    { href: 'news.html', label: 'News' },
    { href: 'contact.html', label: 'Contact' },
  ];

  var LOGO_SVG = '<svg class="logo-shield" viewBox="0 0 100 120" fill="none">'
    + '<path d="M50 4 92 18v52c0 26-18 42-42 46C26 112 8 96 8 70V18L50 4z" fill="#1F6B3B" stroke="#D89A2E" stroke-width="2.5"/>'
    + '<g stroke="#D89A2E" stroke-width="1.6" stroke-linecap="round"><line x1="50" y1="22" x2="50" y2="14"/><line x1="62" y1="26" x2="67" y2="20"/><line x1="38" y1="26" x2="33" y2="20"/><line x1="68" y1="38" x2="75" y2="36"/><line x1="32" y1="38" x2="25" y2="36"/></g>'
    + '<circle cx="50" cy="38" r="9" fill="#D89A2E"/>'
    + '<rect x="47" y="52" width="6" height="14" rx="2" fill="#7A4A1E"/>'
    + '<circle cx="50" cy="50" r="11" fill="#2E8B57"/>'
    + '<circle cx="42" cy="54" r="6" fill="#2E8B57"/>'
    + '<circle cx="58" cy="54" r="6" fill="#2E8B57"/>'
    + '<path d="M28 78c6-4 14-4 22 0 8-4 16-4 22 0v10c-6-4-14-4-22 0-8-4-16-4-22 0V78z" fill="#FAF7F2" stroke="#D89A2E" stroke-width="1.4"/>'
    + '<line x1="50" y1="78" x2="50" y2="88" stroke="#D89A2E" stroke-width="1.2"/>'
    + '<path d="M22 96c4 6 10 8 16 8M78 96c-4 6-10 8-16 8" stroke="#D89A2E" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
    + '</svg>';

  var LOGO_TEXT = '<div class="logo-text"><div class="logo-name">Lukenya University</div><div class="logo-motto">Postera Crescam Laude</div></div>';

  var ICON = {
    phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>',
    chevron: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#0E2E1A"/></svg>',
  };

  function buildHeader() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    var navLinks = NAV.map(function (item) {
      var active = item.href === path ? ' active' : '';
      return '<a href="' + item.href + '" class="' + active.trim() + '">' + item.label + '</a>';
    }).join('');

    var mobileLinks = NAV.map(function (item) {
      var active = item.href === path ? ' active' : '';
      return '<a href="' + item.href + '" class="' + active.trim() + '">' + item.label + '</a>';
    }).join('');

    return ''
      + '<div class="utility-bar"><div class="container"><div class="utility-left">'
      + '<a href="tel:+254700000000">' + ICON.phone + ' +254 700 000 000</a>'
      + '<a href="mailto:info@lukenyauniversity.ac.ke">' + ICON.mail + ' info@lukenyauniversity.ac.ke</a>'
      + '</div><div class="utility-right">'
      + '<a href="admissions.html" class="group-link">Apply Now ' + ICON.chevron + '</a>'
      + '<span class="sep">|</span>'
      + '<span style="font-style:italic;color:rgba(255,255,255,0.7)">Postera Crescam Laude</span>'
      + '</div></div></div>'

      + '<header class="site-header"><div class="container header-inner">'
      + '<a href="index.html" class="logo-wrap">' + LOGO_SVG + LOGO_TEXT + '</a>'
      + '<nav class="main-nav">' + navLinks + '</nav>'
      + '<button class="hamburger" id="hamburger" aria-label="Open menu">' + ICON.menu + '</button>'
      + '</div></header>'

      + '<div class="mobile-nav" id="mobileNav">'
      + '<div class="mobile-overlay" id="mobileOverlay"></div>'
      + '<div class="mobile-panel">'
      + '<div class="mobile-panel-header">' + LOGO_TEXT
      + '<button class="mobile-close" id="mobileClose" aria-label="Close menu">' + ICON.close + '</button>'
      + '</div>'
      + '<nav class="mobile-links">' + mobileLinks + '</nav>'
      + '<div class="mobile-contact">'
      + '<a href="tel:+254700000000">' + ICON.phone + ' +254 700 000 000</a>'
      + '<a href="mailto:info@lukenyauniversity.ac.ke">' + ICON.mail + ' info@lukenyauniversity.ac.ke</a>'
      + '</div>'
      + '</div></div>';
  }

  function buildFooter() {
    var footerLinks = NAV.map(function (item) {
      return '<a href="' + item.href + '">' + item.label + '</a>';
    }).join('');

    return ''
      + '<footer class="site-footer"><div class="container">'
      + '<div class="footer-grid">'
      + '<div class="footer-brand">'
      + '<div class="logo-wrap">' + LOGO_SVG + LOGO_TEXT + '</div>'
      + '<p>A chartered university along the Athi River, providing solutions through education, training, research and community service.</p>'
      + '<div class="footer-social">'
      + '<a href="#" aria-label="Facebook">' + ICON.facebook + '</a>'
      + '<a href="#" aria-label="Twitter">' + ICON.twitter + '</a>'
      + '<a href="#" aria-label="LinkedIn">' + ICON.linkedin + '</a>'
      + '<a href="#" aria-label="YouTube">' + ICON.youtube + '</a>'
      + '</div></div>'
      + '<div><h4 class="footer-heading">Explore</h4><div class="footer-links">' + footerLinks + '</div></div>'
      + '<div><h4 class="footer-heading">Contact</h4><ul class="footer-contact-list">'
      + '<li>' + ICON.pin + ' Lukenya University, Mtito Andei, along the Athi River, Makueni County, Kenya</li>'
      + '<li>' + ICON.phone + ' <a href="tel:+254700000000">+254 700 000 000</a></li>'
      + '<li>' + ICON.mail + ' <a href="mailto:info@lukenyauniversity.ac.ke">info@lukenyauniversity.ac.ke</a></li>'
      + '<li>' + ICON.clock + ' Mon–Fri, 8:30 AM – 5:00 PM (EAT)</li>'
      + '</ul></div>'
      + '</div>'
      + '<div class="footer-bottom">'
      + '<p>© <span id="year">' + new Date().getFullYear() + '</span> Lukenya University. All rights reserved.</p>'
      + '<p style="font-style:italic">Postera Crescam Laude — We Labor for the Benefit of Future Generations</p>'
      + '</div></div>'
      + '<button class="back-to-top" id="backToTop" aria-label="Back to top">' + ICON.arrowUp + '</button>'
      + '</footer>';
  }

  function inject() {
    var headerSlot = document.getElementById('header-slot');
    var footerSlot = document.getElementById('footer-slot');
    if (headerSlot) headerSlot.innerHTML = buildHeader();
    if (footerSlot) footerSlot.innerHTML = buildFooter();

    // Back-to-top
    var btt = document.getElementById('backToTop');
    if (btt) btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // Run immediately if DOM is ready, otherwise on DOMContentLoaded.
  // main.js listens for the 'lu:includes-ready' custom event to (re-)init.
  function fireReady() {
    document.dispatchEvent(new CustomEvent('lu:includes-ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { inject(); fireReady(); });
  } else {
    inject();
    fireReady();
  }
})();
