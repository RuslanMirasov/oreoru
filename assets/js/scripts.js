import { hidePreloader, initNavigationMenu, fixHeaderOnScroll, initDownloadPdf } from './helpers.js';
import { initSliders, heroSliderChange, faqSliderChange, cookieSliderChange } from './sliders.js';
import { initAccordeons } from './accordeon.js';
import { popup } from './popup.js';
import { initTimer } from './timer.js';

popup.init();
window.popup = popup;

initNavigationMenu();
fixHeaderOnScroll();
initSliders();
initAccordeons();
initDownloadPdf();
initTimer('01.01.2027 23:59');

setTimeout(() => {
  hidePreloader();
}, 300);

document.addEventListener('DOMContentLoaded', () => {
  heroSliderChange();
  faqSliderChange();
  cookieSliderChange();
});
