/* ================================================================
   schools.html — slider initialisation
   ================================================================ */
import { SCHOOL_IMAGES } from './schools-data.js';
import { SchoolSlider } from './slider.js';

document.addEventListener('DOMContentLoaded', () => {
  const specs = [
    { key: 'girls',      id: 'slider-girls' },
    { key: 'boys',       id: 'slider-boys' },
    { key: 'academy',    id: 'slider-academy' },
    { key: 'jss',        id: 'slider-jss' },
    { key: 'sixthform',  id: 'slider-sixthform' },
    { key: 'university', id: 'slider-university' },
  ];

  specs.forEach(({ key, id }) => {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    wrap.dataset.images   = JSON.stringify(SCHOOL_IMAGES[key]);
    wrap.dataset.sliderId = id;
    new SchoolSlider(wrap);
  });

  /* School tab navigation */
  const btns = document.querySelectorAll('.school-tab-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const headerH = document.getElementById('site-header')?.offsetHeight || 80;
      const tabsH   = document.querySelector('.school-tabs')?.offsetHeight || 50;
      const y       = target.getBoundingClientRect().top + window.scrollY - headerH - tabsH - 16;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
});
