/**
 * THE BLOCK: asset manifest.
 *
 * Every place and prop on the pixel map lives here, on a 480 by 270 grid
 * (16 pixel tiles, three quarter top down view, light from the top left).
 *
 * Each entry is drawn from its `placeholder` shapes (flat rectangles in the
 * palette) until `sprite` is set. To swap in real art, export a PNG at the
 * entry's exact width and height, put it in /public/sprites, and set
 * `sprite: '/sprites/<file>.png'`. No component code changes.
 *
 * Visible text (label, caption, sign text) uses no hyphens or dashes.
 */

export const SCENE = { width: 480, height: 270, grid: 16 } as const;

export type Color =
  | 'ink-900'
  | 'ink-700'
  | 'night-900'
  | 'night-600'
  | 'brick-900'
  | 'brick-700'
  | 'brick-500'
  | 'brick-300'
  | 'stone-700'
  | 'stone-500'
  | 'stone-300'
  | 'leaf-900'
  | 'leaf-600'
  | 'leaf-300'
  | 'paper-200'
  | 'paper-50'
  | 'wood-800'
  | 'wood-500'
  | 'amber-500'
  | 'amber-200'
  | 'husky';

/** One flat placeholder rectangle, positioned relative to its entry. */
export type Shape = {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Fill color (a palette token). */
  c: Color;
  /** Effect hooks: 'lift' (rises on hover), 'flag' (mailbox flag), 'glow' (lit window). */
  fx?: string;
  /** Sign text. `$status` is replaced by the linked project's status. */
  text?: string;
  /** Text color for signs (defaults to ink). */
  ink?: Color;
  /** Smaller sign text, for door signs. */
  small?: boolean;
  /** Only drawn while this is true (e.g. the "Opening soon" sign). */
  when?: 'noPosts' | 'noTeardowns';
};

export type Entry = {
  id: string;
  /** Name tag text. */
  label: string;
  /** Where the place links. Props have no route. */
  route?: string;
  /** What opens there, for the accessible name ("The Square, resume"). */
  hint?: string;
  /** One line in my voice, shown under the name tag. */
  caption?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Higher layers draw on top. */
  layer: number;
  placeholder: Shape[];
  /** Real pixel art. Empty until the sprites exist. */
  sprite?: string;
  /** Content slug for `$status` door signs. */
  project?: string;
  /** The pulsing white dot every clickable place gets, at [x, y] inside the entry (default: the middle). */
  hotspot?: [number, number];
};

const r = (x: number, y: number, w: number, h: number, c: Color, extra: Partial<Shape> = {}): Shape => ({
  x,
  y,
  w,
  h,
  c,
  ...extra,
});

/** A striped awning: alternating colors in 8 pixel bands. */
const awning = (x: number, y: number, w: number, h: number, a: Color, b: Color): Shape[] =>
  Array.from({ length: Math.ceil(w / 8) }, (_, k) => r(x + k * 8, y, Math.min(8, w - k * 8), h, k % 2 ? b : a));

const tree = (): Shape[] => [
  r(8, 22, 4, 14, 'wood-800'),
  r(0, 0, 20, 22, 'leaf-600'),
  r(10, 14, 10, 8, 'leaf-900'),
  r(2, 2, 8, 6, 'leaf-300'),
];

const lamp = (): Shape[] => [r(2, 4, 2, 18, 'stone-700'), r(0, 0, 6, 4, 'ink-700'), r(1, 3, 4, 2, 'amber-500', { fx: 'glow' })];

/** A shop on Product Row: body, name sign, awning, display window with door sign, door. */
function shop(o: {
  id: string;
  label: string;
  route: string;
  hint: string;
  caption: string;
  slot: number;
  body: Color;
  stripes: [Color, Color];
  display: Shape[];
  project: string;
  extra?: Shape[];
}): Entry {
  return {
    id: o.id,
    label: o.label,
    route: o.route,
    hint: o.hint,
    caption: o.caption,
    x: 8 + o.slot * 96,
    y: 204,
    width: 80,
    height: 52,
    layer: 3,
    hotspot: [64, 34],
    project: o.project,
    placeholder: [
      r(0, 0, 80, 52, o.body),
      r(0, 0, 2, 52, 'paper-200'),
      r(6, 4, 68, 10, 'paper-50', { text: o.label }),
      ...awning(0, 16, 80, 5, o.stripes[0], o.stripes[1]),
      r(6, 25, 40, 24, 'night-900'),
      ...o.display,
      r(8, 39, 36, 8, 'paper-50', { text: '$status', small: true }),
      r(54, 25, 20, 27, 'wood-800'),
      r(57, 38, 2, 2, 'paper-200'),
      ...(o.extra ?? []),
    ],
  };
}

/** The block: places (links) and props (scenery). */
export const block: Entry[] = [
  // ── Scenery ──────────────────────────────────────────────
  {
    id: 'sky',
    label: 'Night sky',
    x: 0,
    y: 0,
    width: 480,
    height: 112,
    layer: 0,
    placeholder: [
      r(0, 0, 480, 112, 'night-900'),
      r(288, 10, 8, 8, 'paper-50'),
      ...[
        [30, 8],
        [74, 14],
        [226, 8],
        [258, 24],
        [306, 30],
        [318, 6],
        [96, 4],
      ].map(([x, y]) => r(x, y, 1, 1, 'paper-200')),
    ],
  },
  {
    id: 'ground',
    label: 'Streets and sidewalks',
    x: 0,
    y: 112,
    width: 480,
    height: 158,
    layer: 0,
    placeholder: [
      r(0, 0, 480, 12, 'stone-300'),
      r(0, 10, 480, 2, 'stone-500'),
      r(0, 12, 480, 72, 'stone-700'),
      r(0, 84, 480, 8, 'stone-300'),
      r(0, 92, 480, 52, 'brick-900'),
      r(0, 144, 480, 14, 'ink-700'),
      ...Array.from({ length: 15 }, (_, k) => r(84 + k * 28, 150, 14, 2, 'paper-200')),
    ],
  },
  {
    id: 'plaza',
    label: 'The Square',
    x: 128,
    y: 126,
    width: 208,
    height: 68,
    layer: 1,
    placeholder: [
      r(0, 0, 208, 68, 'stone-300'),
      r(0, 0, 208, 2, 'paper-200'),
      r(0, 22, 208, 1, 'stone-500'),
      r(0, 44, 208, 1, 'stone-500'),
      r(20, 52, 24, 4, 'wood-500'),
      r(22, 56, 2, 4, 'wood-800'),
      r(40, 56, 2, 4, 'wood-800'),
      r(164, 52, 24, 4, 'wood-500'),
      r(166, 56, 2, 4, 'wood-800'),
      r(184, 56, 2, 4, 'wood-800'),
    ],
  },
  { id: 'tree-square-left', label: 'Tree', x: 134, y: 120, width: 20, height: 36, layer: 2, placeholder: tree() },
  { id: 'tree-square-right', label: 'Tree', x: 310, y: 120, width: 20, height: 36, layer: 2, placeholder: tree() },
  { id: 'tree-brownstone', label: 'Tree', x: 318, y: 76, width: 20, height: 36, layer: 3, placeholder: tree() },
  { id: 'lamp-1', label: 'Street lamp', x: 108, y: 96, width: 6, height: 22, layer: 4, placeholder: lamp() },
  { id: 'lamp-2', label: 'Street lamp', x: 204, y: 96, width: 6, height: 22, layer: 4, placeholder: lamp() },
  { id: 'lamp-3', label: 'Street lamp', x: 120, y: 172, width: 6, height: 22, layer: 4, placeholder: lamp() },
  { id: 'lamp-4', label: 'Street lamp', x: 342, y: 172, width: 6, height: 22, layer: 4, placeholder: lamp() },

  // ── Top row ──────────────────────────────────────────────
  {
    id: 'campus',
    label: 'Campus Corner',
    route: '/resume#education',
    hint: 'education',
    caption: 'Northeastern now, Rutgers before. Where I study.',
    x: 0,
    y: 24,
    width: 112,
    height: 88,
    layer: 2,
    hotspot: [56, 72],
    placeholder: [
      r(54, -10, 1, 10, 'stone-300'),
      r(55, -10, 8, 5, 'husky'),
      r(0, 0, 112, 6, 'stone-700'),
      r(0, 6, 112, 3, 'brick-300'),
      r(0, 9, 112, 79, 'brick-500'),
      r(0, 9, 2, 79, 'brick-300'),
      ...[8, 28, 72, 92].flatMap((x) => [r(x, 14, 12, 14, 'paper-200'), r(x, 38, 12, 14, 'paper-200')]),
      r(8, 62, 12, 14, 'paper-200'),
      r(92, 62, 12, 14, 'paper-200'),
      r(46, 12, 6, 22, 'husky'),
      r(60, 12, 6, 22, 'husky'),
      r(48, 62, 16, 26, 'wood-800'),
      r(44, 84, 24, 4, 'stone-300'),
    ],
  },
  {
    id: 'office',
    label: 'The Office',
    route: '/resume#experience',
    hint: 'work experience',
    caption: 'Where I have worked. One lit floor for each role.',
    x: 112,
    y: 4,
    width: 96,
    height: 108,
    layer: 2,
    hotspot: [48, 99],
    placeholder: [
      r(0, 0, 96, 108, 'night-600'),
      r(0, 0, 96, 6, 'ink-700'),
      r(0, 6, 2, 102, 'stone-500'),
      ...Array.from({ length: 7 }, (_, i) =>
        r(6, 10 + i * 12, 84, 7, i === 1 || i === 3 ? 'amber-500' : 'night-900', i === 1 || i === 3 ? { fx: 'glow' } : {}),
      ),
      r(27, 10, 1, 79, 'night-600'),
      r(48, 10, 1, 79, 'night-600'),
      r(69, 10, 1, 79, 'night-600'),
      r(30, 89, 36, 3, 'stone-300'),
      r(34, 92, 28, 16, 'ink-900'),
    ],
  },
  {
    id: 'postoffice',
    label: 'Post Office',
    route: '/contact',
    hint: 'contact',
    caption: 'Get in touch. Drop me a note and I usually reply within a day or two.',
    x: 208,
    y: 40,
    width: 112,
    height: 82,
    layer: 2,
    hotspot: [56, 56],
    placeholder: [
      r(8, -4, 96, 4, 'stone-500'),
      r(0, 0, 112, 8, 'stone-500'),
      r(2, 8, 108, 64, 'stone-300'),
      r(2, 8, 2, 64, 'paper-200'),
      r(22, 11, 68, 9, 'paper-50', { text: 'POST OFFICE' }),
      ...[12, 30, 76, 94].map((x) => r(x, 24, 6, 44, 'paper-50')),
      // Plaque over the door so it's clear this is where to get in touch.
      r(37, 22, 38, 8, 'amber-200', { text: 'CONTACT ME' }),
      r(46, 32, 20, 10, 'night-900'),
      r(46, 44, 20, 28, 'wood-800'),
      r(40, 70, 32, 2, 'stone-500'),
      // Mailbox on the sidewalk. Its flag pops up on /contact/thanks.
      r(94, 62, 12, 16, 'night-600'),
      r(96, 66, 8, 1, 'ink-900'),
      r(99, 78, 2, 4, 'ink-700'),
      r(106, 70, 6, 2, 'brick-300', { fx: 'flag' }),
    ],
  },
  {
    id: 'brownstone',
    label: 'The Brownstone',
    route: '/about',
    hint: 'about me',
    caption: 'Who I am. That’s me in the bright window up top, in my room.',
    x: 336,
    y: 0,
    width: 144,
    height: 112,
    layer: 2,
    hotspot: [72, 95],
    placeholder: [
      r(0, 0, 144, 6, 'wood-800'),
      r(0, 6, 144, 106, 'brick-700'),
      r(0, 6, 2, 106, 'brick-500'),
      r(0, 32, 144, 2, 'brick-900'),
      r(0, 58, 144, 2, 'brick-900'),
      r(0, 84, 144, 2, 'brick-900'),
      // My room: the brightest window on the block.
      r(48, 10, 48, 20, 'wood-800'),
      r(50, 12, 44, 16, 'amber-200', { fx: 'glow' }),
      // Me at the window, waving (placeholder until the real sprite).
      r(57, 14, 8, 2, 'ink-900'),
      r(57, 16, 8, 6, 'wood-500'),
      r(54, 22, 14, 6, 'husky'),
      r(67, 17, 2, 6, 'wood-500'),
      r(66, 15, 3, 2, 'wood-500'),
      r(71, 12, 2, 16, 'amber-500'),
      r(46, 30, 52, 2, 'stone-300'),
      r(14, 12, 16, 16, 'night-900'),
      r(114, 12, 16, 16, 'night-900'),
      ...[14, 42, 86, 114].map((x) => r(x, 37, 16, 18, 'night-900')),
      ...[14, 40, 90, 114].map((x) => r(x, 63, 14, 18, 'night-900')),
      // Plaque over the front door.
      r(56, 73, 32, 9, 'amber-200', { text: 'ABOUT ME' }),
      r(14, 88, 16, 14, 'night-900'),
      r(114, 88, 16, 14, 'night-900'),
      r(62, 86, 20, 18, 'wood-800'),
      r(60, 100, 24, 4, 'stone-500'),
      r(56, 104, 32, 8, 'stone-500'),
    ],
  },

  // ── Middle row ───────────────────────────────────────────
  {
    id: 'newsstand',
    label: 'The Newsstand',
    route: '/blog',
    hint: 'blog',
    caption: 'My writing. New editions when I have something to say.',
    x: 16,
    y: 136,
    width: 96,
    height: 56,
    layer: 3,
    hotspot: [48, 26],
    placeholder: [
      ...awning(0, 0, 96, 8, 'leaf-600', 'paper-50'),
      r(4, 8, 88, 48, 'wood-500'),
      r(8, 12, 80, 24, 'wood-800'),
      ...[12, 30, 48].map((x, i) => r(x, 15, 14, 18, i % 2 ? 'paper-200' : 'paper-50')),
      r(66, 15, 18, 18, 'paper-200'),
      ...[12, 30, 48].map((x) => r(x + 2, 18, 10, 2, 'ink-700')),
      r(68, 18, 14, 2, 'ink-700'),
      r(4, 36, 88, 4, 'wood-800'),
      r(8, 42, 80, 11, 'paper-50', { text: 'First edition coming soon', small: true, when: 'noPosts' }),
    ],
  },
  {
    id: 'square',
    label: 'The Square',
    route: '/resume',
    hint: 'resume on the notice board',
    caption: 'My resume, pinned up for anyone walking by.',
    x: 200,
    y: 132,
    width: 64,
    height: 54,
    layer: 3,
    hotspot: [32, 20],
    placeholder: [
      r(6, 36, 3, 18, 'wood-800'),
      r(55, 36, 3, 18, 'wood-800'),
      r(0, 0, 64, 38, 'wood-800'),
      r(2, 2, 60, 34, 'wood-500'),
      r(6, 5, 12, 14, 'paper-50', { fx: 'lift' }),
      r(22, 6, 14, 11, 'paper-200'),
      r(40, 4, 16, 16, 'paper-50'),
      r(8, 22, 16, 11, 'paper-200'),
      r(30, 21, 10, 13, 'paper-50'),
      r(44, 23, 14, 10, 'paper-200'),
    ],
  },
  {
    id: 'garage',
    label: 'Teardown Garage',
    route: '/portfolio#teardowns',
    hint: 'product teardowns',
    caption: 'Where I take products apart to see how they work.',
    x: 352,
    y: 132,
    width: 112,
    height: 60,
    layer: 3,
    hotspot: [56, 32],
    placeholder: [
      r(0, 0, 112, 6, 'stone-700'),
      r(0, 6, 112, 54, 'brick-900'),
      r(0, 6, 112, 2, 'brick-700'),
      r(20, 9, 72, 9, 'paper-50', { text: 'TEARDOWN GARAGE' }),
      r(14, 22, 84, 38, 'ink-900'),
      r(60, 50, 30, 3, 'wood-500'),
      r(62, 53, 2, 7, 'wood-800'),
      r(86, 53, 2, 7, 'wood-800'),
      // Door half open
      r(14, 22, 84, 18, 'stone-500'),
      ...[26, 31, 36].map((y) => r(14, y, 84, 1, 'stone-300')),
      r(20, 44, 38, 12, 'paper-50', { text: 'Opening soon', small: true, when: 'noTeardowns' }),
    ],
  },

  // ── Product Row (street along the bottom) ────────────────
  {
    id: 'product-row',
    label: 'Product Row',
    route: '/portfolio',
    hint: 'all projects',
    caption: 'Everything I have built, one shop at a time.',
    x: 4,
    y: 257,
    width: 64,
    height: 12,
    layer: 4,
    hotspot: [71, 6],
    placeholder: [r(0, 0, 64, 12, 'leaf-900'), r(1, 1, 62, 10, 'leaf-900', { text: 'PRODUCT ROW', ink: 'paper-50' })],
  },
  shop({
    id: 'bitebrief',
    label: 'BiteBrief',
    route: '/portfolio/bitebrief',
    hint: 'case study',
    caption: 'Food labels in plain English. It explains and never judges.',
    slot: 0,
    body: 'leaf-600',
    stripes: ['paper-50', 'leaf-300'],
    project: 'bitebrief',
    display: [r(9, 28, 8, 9, 'brick-300'), r(19, 30, 7, 7, 'paper-200'), r(28, 27, 8, 10, 'leaf-300'), r(38, 31, 6, 6, 'amber-200')],
  }),
  shop({
    id: 'satistractory',
    label: 'SatisTractory',
    route: '/portfolio/satistractory',
    hint: 'case study',
    caption: 'Neighborhood health reports. First place with a team of six.',
    slot: 1,
    body: 'night-600',
    stripes: ['paper-50', 'stone-300'],
    project: 'satistractory',
    display: [r(9, 27, 34, 11, 'leaf-300'), r(9, 32, 34, 1, 'night-600'), r(25, 27, 1, 11, 'night-600'), r(30, 29, 3, 3, 'brick-300')],
  }),
  shop({
    id: 'unrequited',
    label: 'Unrequited',
    route: '/portfolio/unrequited',
    hint: 'case study',
    caption: 'See who does not follow you back, without giving up your login.',
    slot: 2,
    body: 'brick-300',
    stripes: ['paper-50', 'brick-500'],
    project: 'unrequited',
    display: [r(20, 27, 12, 11, 'ink-700'), r(21, 28, 10, 8, 'paper-200'), r(23, 30, 6, 1, 'brick-500'), r(23, 33, 4, 1, 'brick-500')],
  }),
  {
    id: 'skills',
    label: 'Skills Stand',
    route: '/portfolio#skills',
    hint: 'two Claude skills',
    caption: 'Two Claude skills that replace paywalled apps.',
    x: 296,
    y: 204,
    width: 80,
    height: 52,
    layer: 3,
    hotspot: [40, 30],
    project: 'fitness-plan-builder',
    placeholder: [
      r(0, 0, 80, 52, 'brick-900'),
      r(6, 4, 68, 10, 'paper-50', { text: 'SKILLS STAND' }),
      ...awning(0, 16, 80, 5, 'paper-50', 'amber-200'),
      r(2, 21, 2, 31, 'wood-800'),
      r(76, 21, 2, 31, 'wood-800'),
      r(6, 23, 68, 14, 'wood-800'),
      // Dumbbell (fitness plan) and a receipt (expense splitter)
      r(14, 28, 4, 7, 'ink-700'),
      r(18, 30, 10, 3, 'stone-300'),
      r(28, 28, 4, 7, 'ink-700'),
      r(50, 25, 12, 12, 'paper-50'),
      r(52, 28, 8, 1, 'ink-700'),
      r(52, 31, 6, 1, 'ink-700'),
      r(0, 37, 80, 15, 'wood-500'),
      r(0, 37, 80, 2, 'paper-200'),
      r(22, 41, 36, 8, 'paper-50', { text: '$status', small: true }),
    ],
  },
  shop({
    id: 'pending',
    label: 'Pending',
    route: '/portfolio/pending',
    hint: 'case study',
    caption: 'Still in discovery. A survey first, then a scoped MVP.',
    slot: 4,
    body: 'stone-500',
    stripes: ['stone-300', 'paper-200'],
    project: 'pending',
    display: [r(10, 28, 32, 1, 'stone-500'), r(10, 32, 24, 1, 'stone-500')],
    // Scaffolding: still under construction
    extra: [
      ...[0, 48, 77].map((x) => r(x, 15, 3, 37, 'wood-800')),
      r(0, 22, 80, 2, 'wood-500'),
      r(0, 49, 80, 3, 'wood-500'),
    ],
  }),
];

/** Shops whose panel lists several projects. */
export const skillsStand = ['fitness-plan-builder', 'expense-splitter'];

/** Which place lights up for a project case study. */
export function placeForProject(slug: string): string {
  if (skillsStand.includes(slug)) return 'skills';
  return block.some((e) => e.id === slug) ? slug : 'product-row';
}

// ── My room (/about) ───────────────────────────────────────
// A second 480 by 270 scene. On /about the camera pushes into this window
// on the Brownstone (block coordinates) and crossfades to the room.
export const roomWindow = { x: 384, y: 10, width: 48, height: 20 } as const;

const book = (x: number, y: number, h: number, c: Color, w = 6): Shape => r(x, y + (26 - h), w, h, c);
const shelfRow = (y: number, colors: Color[]): Shape[] => {
  let x = 6;
  return colors.map((c, k) => {
    const w = k % 3 === 1 ? 5 : 6;
    const s = book(x, y, 18 + ((k * 5) % 9), c, w);
    x += w + 1;
    return s;
  });
};

/** The room: objects are links to sections of the About panel (/about#basketball). */
export const room: Entry[] = [
  // ── Scenery ──────────────────────────────────────────────
  {
    id: 'room-walls',
    label: 'Walls and floor',
    x: 0,
    y: 0,
    width: 480,
    height: 270,
    layer: 0,
    placeholder: [
      r(0, 0, 480, 198, 'paper-200'),
      ...Array.from({ length: 15 }, (_, k) => r(16 + k * 32, 6, 2, 190, 'paper-50')),
      r(0, 0, 480, 6, 'wood-800'),
      r(0, 196, 480, 6, 'wood-800'),
      r(0, 202, 480, 68, 'wood-500'),
      ...[220, 238, 256].map((y) => r(0, y, 480, 1, 'wood-800')),
      // Rug
      r(112, 224, 196, 40, 'brick-500'),
      r(116, 228, 188, 32, 'brick-300'),
      // Pennant over the desk
      r(118, 36, 2, 26, 'wood-800'),
      r(120, 36, 36, 12, 'husky'),
      r(120, 48, 24, 6, 'husky'),
    ],
  },
  {
    id: 'room-door',
    label: 'Door',
    x: 444,
    y: 62,
    width: 36,
    height: 140,
    layer: 1,
    placeholder: [r(0, 0, 36, 140, 'wood-800'), r(4, 4, 32, 136, 'brick-700'), r(8, 10, 24, 40, 'brick-900'), r(8, 60, 24, 60, 'brick-900'), r(8, 74, 4, 4, 'amber-500')],
  },

  // ── Objects ──────────────────────────────────────────────
  {
    id: 'bookshelf',
    label: 'Bookshelf',
    route: '/about#product',
    hint: 'how I think about product',
    caption: 'Three ideas I keep coming back to when I build.',
    x: 8,
    y: 52,
    width: 60,
    height: 150,
    layer: 2,
    hotspot: [30, 20],
    placeholder: [
      r(0, 0, 60, 150, 'wood-800'),
      r(4, 4, 52, 142, 'wood-500'),
      ...[34, 70, 106].map((y) => r(4, y, 52, 4, 'wood-800')),
      ...shelfRow(6, ['husky', 'night-600', 'paper-50', 'leaf-600', 'amber-500', 'brick-300', 'stone-500']),
      ...shelfRow(42, ['leaf-300', 'brick-500', 'night-900', 'amber-200', 'stone-300', 'husky', 'leaf-900']),
      ...shelfRow(78, ['night-600', 'paper-50', 'brick-300', 'stone-700', 'leaf-600', 'amber-500']),
      r(8, 124, 18, 18, 'stone-300'),
      r(30, 128, 22, 14, 'leaf-600'),
      r(34, 120, 14, 10, 'leaf-300'),
    ],
  },
  {
    id: 'desk',
    label: 'Desk',
    route: '/about',
    hint: 'about me',
    caption: 'Who I am and what I’m working toward.',
    x: 76,
    y: 96,
    width: 128,
    height: 110,
    layer: 2,
    hotspot: [64, 18],
    placeholder: [
      // Desk lamp
      r(14, 30, 2, 28, 'stone-700'),
      r(6, 24, 20, 8, 'amber-500', { fx: 'glow' }),
      // Monitor
      r(36, 0, 56, 40, 'ink-900'),
      r(40, 4, 48, 30, 'night-600'),
      r(44, 10, 28, 2, 'amber-200'),
      r(44, 16, 36, 2, 'paper-200'),
      r(44, 22, 20, 2, 'paper-200'),
      r(60, 40, 8, 12, 'ink-700'),
      r(52, 52, 24, 4, 'ink-700'),
      // Keyboard and mug
      r(44, 56, 36, 3, 'stone-500'),
      r(98, 48, 7, 9, 'paper-50'),
      r(105, 50, 2, 4, 'paper-50'),
      // Desk
      r(0, 59, 128, 7, 'wood-800'),
      r(4, 66, 6, 44, 'wood-800'),
      r(118, 66, 6, 44, 'wood-800'),
      r(84, 66, 34, 26, 'wood-500'),
      r(84, 78, 34, 1, 'wood-800'),
      r(98, 71, 6, 2, 'amber-500'),
      r(98, 84, 6, 2, 'amber-500'),
    ],
  },
  {
    id: 'room-window',
    label: 'Window',
    route: '/',
    hint: 'back to the block',
    caption: 'Step back out onto the block.',
    x: 206,
    y: 18,
    width: 84,
    height: 88,
    layer: 2,
    hotspot: [42, 28],
    placeholder: [
      r(6, 0, 72, 82, 'wood-800'),
      r(10, 4, 64, 74, 'night-900'),
      ...[
        [16, 10],
        [40, 16],
        [62, 8],
        [28, 26],
        [54, 30],
      ].map(([x, y]) => r(x, y, 2, 2, 'paper-50')),
      r(10, 54, 14, 24, 'night-600'),
      r(24, 46, 12, 32, 'night-600'),
      r(36, 58, 14, 20, 'night-600'),
      r(50, 42, 10, 36, 'night-600'),
      r(60, 52, 14, 26, 'night-600'),
      ...[
        [14, 60],
        [28, 52],
        [28, 62],
        [53, 48],
        [53, 58],
        [64, 58],
      ].map(([x, y]) => r(x, y, 2, 2, 'amber-500')),
      r(40, 4, 4, 74, 'wood-800'),
      r(10, 38, 64, 3, 'wood-800'),
      r(0, 82, 84, 5, 'stone-300'),
    ],
  },
  {
    id: 'gym-bag',
    label: 'Gym bag',
    route: '/about#weightlifting',
    hint: 'weightlifting',
    caption: 'Lean bulk in progress.',
    x: 200,
    y: 206,
    width: 92,
    height: 40,
    layer: 3,
    hotspot: [26, 24],
    placeholder: [
      r(8, 2, 4, 12, 'ink-700'),
      r(40, 2, 4, 12, 'ink-700'),
      r(8, 0, 36, 4, 'ink-700'),
      r(0, 10, 52, 28, 'night-600'),
      r(0, 10, 52, 3, 'night-900'),
      r(4, 18, 44, 2, 'stone-300'),
      r(40, 26, 8, 6, 'husky'),
      // Dumbbells
      r(60, 24, 6, 14, 'ink-700'),
      r(66, 29, 14, 4, 'stone-500'),
      r(80, 24, 6, 14, 'ink-700'),
    ],
  },
  {
    id: 'tv',
    label: 'TV and media shelf',
    route: '/about#media',
    hint: 'movies, TV, and anime',
    caption: 'What I’m watching, from superhero films to anime.',
    x: 304,
    y: 88,
    width: 104,
    height: 114,
    layer: 2,
    hotspot: [52, 24],
    placeholder: [
      r(8, 0, 88, 58, 'ink-900'),
      r(12, 4, 80, 48, 'night-600'),
      r(12, 36, 80, 16, 'leaf-600'),
      r(12, 44, 80, 8, 'leaf-900'),
      r(70, 10, 10, 10, 'amber-200'),
      r(40, 58, 24, 4, 'ink-700'),
      r(0, 62, 104, 52, 'wood-800'),
      r(4, 70, 46, 18, 'wood-500'),
      r(54, 70, 46, 18, 'wood-500'),
      r(4, 92, 46, 18, 'wood-500'),
      r(54, 92, 46, 18, 'wood-500'),
      r(10, 80, 24, 8, 'ink-700'),
      r(30, 83, 2, 2, 'leaf-300'),
      ...(['husky', 'night-900', 'amber-500', 'paper-50', 'brick-500', 'leaf-600'] as Color[]).map((c, k) => r(58 + k * 5, 74, 4, 14, c)),
      r(8, 96, 16, 14, 'stone-300'),
      ...(['brick-300', 'night-600', 'amber-200', 'stone-500'] as Color[]).map((c, k) => r(58 + k * 6, 98, 5, 12, c)),
    ],
  },
  {
    id: 'skis',
    label: 'Skis',
    route: '/about#skiing',
    hint: 'skiing',
    caption: 'New this winter. Greens, Blues, and some Double Blacks.',
    x: 414,
    y: 44,
    width: 26,
    height: 158,
    layer: 2,
    hotspot: [9, 48],
    placeholder: [
      r(2, 4, 6, 154, 'brick-500'),
      r(4, 0, 4, 6, 'brick-500'),
      r(10, 4, 6, 154, 'night-600'),
      r(12, 0, 4, 6, 'night-600'),
      r(2, 90, 14, 6, 'ink-700'),
      r(20, 18, 2, 140, 'stone-700'),
      r(24, 22, 2, 136, 'stone-700'),
      r(18, 146, 6, 2, 'ink-700'),
    ],
  },
  {
    id: 'basketball',
    label: 'Basketball',
    route: '/about#basketball',
    hint: 'basketball',
    caption: 'Playing since 4th grade.',
    x: 446,
    y: 216,
    width: 24,
    height: 24,
    layer: 3,
    hotspot: [12, 12],
    placeholder: [
      r(6, 0, 12, 24, 'amber-500'),
      r(0, 6, 24, 12, 'amber-500'),
      r(2, 2, 20, 20, 'amber-500'),
      r(11, 0, 2, 24, 'ink-900'),
      r(0, 11, 24, 2, 'ink-900'),
      r(5, 3, 2, 18, 'ink-900'),
      r(17, 3, 2, 18, 'ink-900'),
    ],
  },
];

/** Room objects in the order the About panel lists them (desk first). */
export const roomObjects = ['desk', 'bookshelf', 'gym-bag', 'basketball', 'skis', 'tv'];
