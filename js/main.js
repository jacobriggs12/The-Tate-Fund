import { initNavigation } from './navigation.js';
import { initHero } from './hero.js';
import { initExplore } from './explore.js';
import { initReveal } from './reveal.js?v=4';
import { initDialogs } from './dialogs.js';
import { initAccordion } from './accordion.js';
import { initCookies } from './cookies.js?v=3';

// fallback, the host-level redirect should catch this first
if (/^(www\.)?thetatefund\.com$/.test(location.hostname) && (location.hostname[0] !== 'w' || location.protocol === 'http:')) {
  location.replace(`https://www.thetatefund.com${location.pathname}${location.search}${location.hash}`);
}

initCookies();
initNavigation();
initHero();
initExplore();
initReveal();
initDialogs();
initAccordion();
