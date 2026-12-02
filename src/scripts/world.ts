/**
 * Small vanilla script for the World layout. Runs once; the router keeps the
 * block on screen, and `astro:page-load` fires after every navigation.
 *  - Skip the tour switch (remembered in localStorage)
 *  - Welcome card dismissal (remembered)
 *  - Marks the place for the current route
 */
type BlockWindow = Window & {
  __tour?: string;
  __welcome?: string;
  __fitWorld?: () => void;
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
}

function dismissWelcome() {
  w.__welcome = 'off';
  root.dataset.welcome = 'off';
  save('block:welcome', 'off');
}

/** Sections of a panel that belong to another place (/resume#experience is The Office). */
const hashPlaces: Record<string, string> = {
  '#experience': 'office',
  '#education': 'campus',
  '#skills': 'skills',
  '#teardowns': 'garage',
};

/** The place for the current route, refined by the URL hash. */
function currentPlace() {
  return hashPlaces[location.hash] ?? root.dataset.place;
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
  }
});

window.addEventListener('hashchange', markActivePlace);

document.addEventListener('astro:page-load', () => {
  syncToggle();
  markActivePlace();
});
