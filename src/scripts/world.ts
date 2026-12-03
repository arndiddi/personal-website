/**
 * Small vanilla script for the World layout. Runs once; the router keeps the
 * block on screen, and `astro:page-load` fires after every navigation.
 *  - Traditional view switch (remembered in localStorage)
 *  - Welcome card: shown on a fresh visit to /, hidden once you move around or dismiss it
 *  - Back link in Traditional view
 *  - Marks the place for the current route and eases the camera to it
 *  - Escape closes the panel and returns to the block
 */
import { navigate } from 'astro:transitions/client';

type BlockWindow = Window & {
  __tour?: string;
  __welcome?: string;
  __fitWorld?: () => void;
  __camera?: (animate: boolean) => void;
  __placeFor?: () => string;
  __roomSections?: () => void;
};
const w = window as BlockWindow;
const root = document.documentElement;

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode or blocked storage: the choice lasts for this visit */
  }
}

function syncToggle() {
  const off = root.dataset.tour === 'off';
  document.querySelectorAll('[data-tour-toggle]').forEach((el) => el.setAttribute('aria-checked', String(off)));
}

function setTour(off: boolean) {
  w.__tour = off ? 'off' : 'on';
  root.dataset.tour = w.__tour;
  save('block:tour', w.__tour);
  syncToggle();
  if (!off) w.__fitWorld?.();
  w.__camera?.(false);
}

/** Hide the welcome card for the rest of this visit (it comes back on the next fresh visit). */
function dismissWelcome() {
  w.__welcome = 'off';
  root.dataset.welcome = 'off';
}

/** The place for the current route, refined by the URL hash (the map lives in the layout). */
function currentPlace() {
  return w.__placeFor?.() ?? root.dataset.place;
}

/** Light up the place this route belongs to. */
function markActivePlace() {
  const active = currentPlace();
  document.querySelectorAll<HTMLAnchorElement>('.scene .place').forEach((a) => {
    if (a.dataset.place === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

document.addEventListener('click', (event) => {
  const target = event.target as Element | null;
  if (!target) return;
  if (target.closest('[data-tour-toggle]')) {
    setTour(root.dataset.tour !== 'off');
  } else if (target.closest('[data-tour-skip]')) {
    dismissWelcome();
    setTour(true);
  } else if (target.closest('[data-welcome-dismiss]')) {
    dismissWelcome();
  } else if (target.closest('[data-panel-back]')) {
    // Back to the page you came from on this site; a direct visit falls back to the link (/).
    const index = (history.state as { index?: number } | null)?.index ?? 0;
    if (index > 0) {
      event.preventDefault();
      history.back();
    }
  }
});

// Same page, new section (The Office on /resume is /resume#experience): move the camera.
// The router changes the hash with pushState, so no hashchange fires; check after clicks too.
let lastHash = location.hash;
function syncHash() {
  if (location.hash === lastHash) return;
  lastHash = location.hash;
  markActivePlace();
  // In my room, each object swaps the About panel to its own section.
  if (root.dataset.scene === 'room') {
    w.__roomSections?.();
    if (root.dataset.tour !== 'off') document.querySelector('[data-panel-scroll]')?.scrollTo(0, 0);
  }
  w.__camera?.(true);
}
window.addEventListener('hashchange', syncHash);
window.addEventListener('popstate', () => setTimeout(syncHash, 0));
document.addEventListener('click', (event) => {
  if ((event.target as Element | null)?.closest('a[href*="#"]')) setTimeout(syncHash, 0);
});

// Escape closes the panel. Not while typing in a form field, so a draft message isn't lost.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  if (!document.querySelector('.panel')) return;
  const target = event.target as Element | null;
  if (target?.closest('input, textarea, select, [contenteditable]')) return;
  event.preventDefault();
  navigate('/');
});

// Coming back to the block from a panel: put keyboard focus on the place you left.
let returnTo = '';
document.addEventListener('astro:before-preparation', (event) => {
  const to = (event as Event & { to: URL }).to;
  const leaving = root.dataset.scene === 'room' ? 'brownstone' : currentPlace() ?? '';
  returnTo = to.pathname === '/' && document.querySelector('.panel') ? leaving : '';
});

// After each navigation the panel is new and the block is the same: mark the place, ease over.
document.addEventListener('astro:after-swap', () => {
  lastHash = location.hash;
  markActivePlace();
  w.__roomSections?.();
  w.__camera?.(true);
});

document.addEventListener('astro:page-load', () => {
  syncToggle();
  markActivePlace();
  if (returnTo) {
    document.querySelector<HTMLElement>(`.scene .place[data-place="${returnTo}"]`)?.focus({ preventScroll: true });
    returnTo = '';
  }
});
