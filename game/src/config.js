// NO GRAVY FOR CHESTER! — tuning, palette and field. 1280x720 logical, DPR-sharp.
export const FIELD = { width: 1280, height: 720, groundY: 640 };
export const STEP = 1 / 60;
export const INK = '#221109';
export const PALETTE = {
  cream: '#fff3d6', parchment: '#ffe9b8', paper: '#fff8e7', ink: INK,
  red: '#d92b1f', darkRed: '#a3160e', orange: '#f07b1d', gold: '#f6b73c',
  yellow: '#ffd94d', green: '#3f7a3a', teal: '#2e7f7a', brown: '#8a5230',
  wall: '#f7c948', wall2: '#f2b93b', floorA: '#e8622a', floorB: '#fff1d6',
  wood: '#a06a35', woodDark: '#7a4a26', pink: '#e58aa0', barnRed: '#b03a2a',
};
export const FONT = '"Trebuchet MS", "Comic Sans MS", system-ui, sans-serif';
export const FONT_B = '"Trebuchet MS", "Comic Sans MS", system-ui, sans-serif';
export const BEST_KEY = 'chester.best';
export const PERKS_KEY = 'chester.perks.v1';
export const PLAYER = { w: 86, h: 96, speed: 340, jumpV: 640, flutterV: 260, dashV: 720, slideH: 52 };
export const CLOCK = { startMin: 3 * 60 + 45, dinnerMin: 4 * 60 }; // 3:45 -> 4:00 PM
export function clockText(mins) {
  const h = Math.floor(mins / 60), m = Math.floor(mins % 60);
  return h + ':' + String(m).padStart(2, '0') + ' PM';
}
export function fmtScore(n) { return n.toLocaleString('en-US'); }
export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
