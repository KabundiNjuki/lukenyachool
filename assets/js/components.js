/* ================================================================
   THE LUKENYA SCHOOLS — Shared Header & Footer Components
   ================================================================ */

const LOGO_PATH = 'https://ik.imagekit.io/4psazwztd/tr:w-400,q-80/lukenya/lukenya/lukenya%20jss/LOGO.png';

const SCHOOLS = [
  {
    slug: 'girls',
    name: 'Lukenya Girls High School',
    desc: 'Excellence, Character & Leadership',
    img: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/lukenya%20girls/lukenya%20girls%20main.jpeg',
  },
  {
    slug: 'boys',
    name: 'Lukenya Boys High School',
    desc: 'Shaping Tomorrow\'s Leaders',
    img: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/lukenya%20boys/lekunya%20boys%20main.jpg',
  },
  {
    slug: 'academy',
    name: 'Lukenya Academy',
    desc: 'Kindergarten – Primary (CBC)',
    img: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/lukenya%20academy/lukenya%20academy%20main%20building.jpg',
  },
  {
    slug: 'jss',
    name: 'Lukenya JSS',
    desc: 'Junior Secondary School',
    img: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/lukenya%20jss/lukenya%20jss%20area.png',
  },
  {
    slug: 'sixthform',
    name: 'Lukenya Sixth Form',
    desc: 'British Curriculum A-Levels',
    img: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/lukenya%20sixth%20form%20british%20curriculum/view%201%20lukenya%20sixth%20form.jpg',
  },
  {
    slug: 'university',
    name: 'Lukenya University',
    desc: 'Where Knowledge Meets Purpose',
    img: 'https://ik.imagekit.io/4psazwztd/tr:w-1920,q-80/lukenya/lukenya/LUKENYA%20UNI/maincampus.jpg',
  },
];

function buildHeader() {
  const megaItems = SCHOOLS.map(s => `
    <a class="mega-item" href="/schools.html#${s.slug}">
      <img class="mega-thumb" src="${s.img}" alt="${s.name}" loading="lazy">
      <div class="mega-info">
        <div class="mega-name">${s.name}</div>
        <div class="mega-desc">${s.desc}</div>
        <span class="mega-visit">Visit site →</span>
      </div>
    </a>
  `).join('');

  const mobileSub = SCHOOLS.map(s => `
    <a href="/schools.html#${s.slug}">${s.name}</a>
  `).join('');

  return `
    <div class="utility-bar">
      <div class="container">
        <div class="utility-left">
          <a href="tel:+254020206456"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.86 6.18a2 2 0 012-2.18h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L9.91 11a16 16 0 006.07 6.07l1.17-1.17a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>+254 020 206 45 66</a>
          <a href="mailto:info@lukenyaschools.ac.ke"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>info@lukenyaschools.ac.ke</a>
          <a href="#"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>Athi River, Machakos County</a>
        </div>
        <div class="utility-right">
          <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
          <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="X (Twitter)"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.26 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg></a>
        </div>
      </div>
    </div>

    <header id="site-header">
      <div class="container">
        <nav class="nav-inner">
          <a class="nav-logo" href="/index.html">
            <img src="${LOGO_PATH}" alt="The Lukenya Schools">
          </a>

          <ul class="nav-links">
            <li class="nav-item"><a class="nav-link" href="/index.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="/about.html">About Us</a></li>
            <li class="nav-item">
              <a class="nav-link" href="/schools.html">
                Our Schools
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </a>
              <div class="mega-menu">
                <div class="mega-grid">${megaItems}</div>
              </div>
            </li>
            <li class="nav-item"><a class="nav-link" href="/admissions.html">Admissions</a></li>
            <li class="nav-item"><a class="nav-link" href="/news.html">News & Updates</a></li>
            <li class="nav-item"><a class="nav-link" href="/transport.html">Transport</a></li>
            <li class="nav-item"><a class="nav-link" href="/contact.html">Contact</a></li>
          </ul>

          <a class="btn btn-primary nav-cta" href="/admissions.html">Apply Now</a>

          <button class="hamburger" id="hamburger" aria-label="Open navigation">
            <span></span><span></span><span></span>
          </button>
        </nav>
      </div>
    </header>

    <!-- Mobile Nav Overlay -->
    <div class="mobile-nav-overlay" id="mobile-overlay"></div>

    <!-- Mobile Nav -->
    <nav class="mobile-nav" id="mobile-nav">
      <button class="mobile-nav-close" id="mobile-close">✕</button>
      <div class="mobile-nav-logo">
        <a href="/index.html"><img src="${LOGO_PATH}" alt="The Lukenya Schools"></a>
      </div>
      <a href="/index.html">Home</a>
      <a href="/about.html">About Us</a>
      <button class="mobile-schools-toggle" id="mobile-schools-toggle">
        Our Schools
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="mobile-schools-sub" id="mobile-schools-sub">
        ${mobileSub}
      </div>
      <a href="/admissions.html">Admissions</a>
      <a href="/news.html">News & Updates</a>
      <a href="/transport.html">Transport</a>
      <a href="/contact.html">Contact</a>
      <hr>
      <a class="btn btn-primary" href="/admissions.html">Apply Now →</a>
    </nav>
  `;
}

function buildFooter() {
  const schoolLinks = SCHOOLS.map(s => `
    <li><a href="/schools/${s.slug}/index.html">→ ${s.name}</a></li>
  `).join('');

  return `
    <footer id="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="${LOGO_PATH}" alt="The Lukenya Schools">
            <p>The Lukenya Schools is an umbrella of six distinguished institutions united by a single mission: nurturing lifelong learners and responsible citizens ready to meet the challenges of the future.</p>
            <div class="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="X (Twitter)"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.26 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg></a>
            </div>
          </div>
          <div class="footer-col">
            <h5>Our Schools</h5>
            <ul>${schoolLinks}</ul>
          </div>
          <div class="footer-col">
            <h5>Quick Links</h5>
            <ul>
              <li><a href="/about.html">→ About Us</a></li>
              <li><a href="/admissions.html">→ Admissions</a></li>
              <li><a href="/news.html">→ News & Updates</a></li>
              <li><a href="/transport.html">→ Transport</a></li>
              <li><a href="/contact.html">→ Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h5>Contact Us</h5>
            <div class="footer-contact-item">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Athi River, Machakos County, Kenya</span>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.86 6.18a2 2 0 012-2.18h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L9.91 11a16 16 0 006.07 6.07l1.17-1.17a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <a href="tel:+254020206456">+254 020 206 45 66</a>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a href="mailto:info@lukenyaschools.ac.ke">info@lukenyaschools.ac.ke</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} The Lukenya Schools. All rights reserved. A Tradition of Excellence.</p>
          <p>Athi River, Machakos County, Kenya</p>
        </div>
      </div>
    </footer>
  `;
}

function buildPreloader() {
  return `
    <div id="preloader">
      <div class="preloader-inner">
        <img src="${LOGO_PATH}" alt="The Lukenya Schools">
        <div class="preloader-bar"></div>
      </div>
    </div>
  `;
}

export { buildHeader, buildFooter, buildPreloader, SCHOOLS };
