// Menus & end screens: main menu diorama, pause, how-to, level-clear, caught, escaped.
import { FIELD, INK, clockText, fmtScore } from './config.js';
import { LEVELS, PERKS } from './levelsData.js';
import { card, text, inkText, rr, bubble } from './drawPrimitives.js';
import { drawChester } from './chesterTurkey.js';
import { drawHector } from './hectorFarmerAI.js';
import { drawBuster } from './busterDog.js';
import { drawScenery, drawFarmyardDusk, drawFlameJet, drawHayBale, drawPumpkin, ovenUnit } from './innScenery.js';
import { loadPerks } from './innPerksSave.js';

function button(ctx, x, y, w, h, label, active, big) {
  rr(ctx, x, y, w, h, 12); ctx.fillStyle = active ? '#ffd94d' : '#fff8e7'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + (big ? 9 : 6), big ? 24 : 16, INK, 900, 'center');
  return { x, y, w, h, label };
}
function smallButton(ctx, x, y, w, h, label, active) {
  rr(ctx, x, y, w, h, 8); ctx.fillStyle = active ? '#ffd94d' : 'rgba(255,248,231,0.92)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 4, 12, INK, 900, 'center');
  return { x, y, w, h, label };
}
function modeButton(ctx, x, y, w, h, name, sub, active) {
  rr(ctx, x, y, w, h, 10);
  ctx.fillStyle = active ? 'rgba(90,52,20,0.94)' : 'rgba(34,17,9,0.85)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = active ? '#ffd94d' : '#8a6a3a'; ctx.stroke();
  text(ctx, name, x + w / 2, y + 20, 17, active ? '#ffd94d' : '#f6b73c', 900, 'center');
  text(ctx, sub, x + w / 2, y + 36, 11, '#fff3d6', 700, 'center');
  return { x, y, w, h, label: name };
}
function goldTitle(ctx, s, x, y, size) {
  ctx.save();
  ctx.font = '900 ' + size + 'px "Trebuchet MS", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  ctx.fillStyle = '#7a3a10'; ctx.fillText(s, x, y + 5);
  ctx.lineWidth = 8; ctx.strokeStyle = '#3a1c08'; ctx.strokeText(s, x, y);
  const grad = ctx.createLinearGradient(0, y - size, 0, y);
  grad.addColorStop(0, '#ffe98a'); grad.addColorStop(0.5, '#f6b73c'); grad.addColorStop(1, '#d2691e');
  ctx.fillStyle = grad; ctx.fillText(s, x, y);
  ctx.restore();
}
function portraitBadge(ctx, x, y, r, draw) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#ffd94d'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.clip();
  ctx.translate(x, y + r * 0.55); ctx.scale(0.62, 0.62);
  draw(ctx);
  ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
}
export function drawMenu(ctx, s, t) {
  // PLUCK & RUN cover: full-bleed dusk farmyard, no white wash — the scene IS the menu.
  drawFarmyardDusk(ctx, t);
  // --- diorama: pumpkin, Thatch, Buster, big Chester, hay, oven + flame jet
  drawPumpkin(ctx, 110, 505, 44);
  drawHector(ctx, { x: 260, y: 445, dir: 1, state: 'CHASING', t: 0 }, t);
  ctx.save(); ctx.translate(380, 478); ctx.scale(1.25, 1.25);
  drawBuster(ctx, { x: 0, y: 0, dir: 1, bark: 1 }, t); ctx.restore();
  ctx.save(); ctx.translate(600, 395); ctx.scale(1.7, 1.7);
  drawChester(ctx, { x: 0, y: 0, face: 1, flutter: true, onGround: false }, t); ctx.restore();
  drawHayBale(ctx, 800, 470, 110, 64);
  drawHayBale(ctx, 875, 425, 100, 58);
  ovenUnit(ctx, 985, 430, 425, 0, t);
  // glowing vent on the oven mouth where the jet bursts out
  ctx.fillStyle = '#3a0d08'; ctx.beginPath(); ctx.ellipse(988, 505, 14, 42, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff8c1a'; ctx.beginPath(); ctx.ellipse(988, 505, 8, 30, 0, 0, 7); ctx.fill();
  drawFlameJet(ctx, 990, 505, 340, 1, t);
  // --- kicker pill
  rr(ctx, 400, 16, 480, 28, 14); ctx.fillStyle = 'rgba(34,17,9,0.78)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#f6b73c'; ctx.stroke();
  text(ctx, 'THANKSGIVING STEALTHY BREAKOUT · FARMYARD → BARN → KITCHEN', 640, 35, 13, '#ffd94d', 800, 'center');
  // --- huge golden title + character badges
  portraitBadge(ctx, 255, 90, 32, c => drawChester(c, { x: 0, y: 0, face: 1, flutter: false, onGround: true }, t));
  portraitBadge(ctx, 1025, 90, 32, c => drawHector(c, { x: 0, y: 0, dir: 1, state: 'PATROL', t: 0 }, t));
  goldTitle(ctx, 'NO GRAVY FOR CHESTER!', 640, 106, 54);
  inkText(ctx, 'Outsmart Farmer Thatch & Buster the Bloodhound — hide, draft Perks, bait traps & dodge 425°F ovens!', 640, 138, 16, '#fff3d6', 700, 'center', 4);
  // --- mode buttons (PLUCK & RUN layout)
  const ui = {};
  ui.modeStory = modeButton(ctx, 230, 530, 260, 40, 'GREAT ESCAPE', '8 Levels · 400+ Points', s.mode === 'story');
  ui.modeEndless = modeButton(ctx, 510, 530, 260, 40, 'ENDLESS HARVEST', 'Endless · Rising Heat', s.mode === 'endless');
  ui.modeStealth = modeButton(ctx, 790, 530, 260, 40, 'IRON OVEN', '1 Life · Score ×2 · 425°F', s.mode === 'stealth');
  // --- big orange start
  rr(ctx, 440, 580, 400, 52, 12); ctx.fillStyle = '#f07b1d'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, 444, 584, 392, 20, 8); ctx.fillStyle = 'rgba(255,220,140,0.5)'; ctx.fill();
  text(ctx, '▶  START ESCAPE  [SPACE / CLICK]', 640, 614, 24, '#fff8e7', 900, 'center');
  ui.start = { x: 440, y: 580, w: 400, h: 52, label: 'START' };
  // --- small row: how to, level pills, perks, sound
  ui.howto = smallButton(ctx, 340, 640, 140, 28, 'HOW TO PLAY', false);
  ui.levels = [];
  LEVELS.forEach((L, i) => {
    const b = smallButton(ctx, 499 + i * 36, 640, 30, 28, String(L.n), s.level.n === L.n);
    ui.levels.push(b);
  });
  ui.perks = smallButton(ctx, 800, 640, 140, 28, 'INN PERKS (' + loadPerks().length + '/6)', false);
  ui.mute = smallButton(ctx, 950, 640, 140, 28, s.audio.muted ? 'SOUND: OFF [M]' : 'SOUND: ON [M]', false);
  // --- control ribbon
  ctx.fillStyle = 'rgba(34,17,9,0.92)'; ctx.fillRect(0, 688, FIELD.width, 32);
  ctx.fillStyle = '#fff8e7'; ctx.font = '700 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('[A/D] RUN   ·   [SPACE] JUMP & FLUTTER   ·   [S] SLIDE   ·   [E] HIDE   ·   [SHIFT] DASH   ·   [CLICK] AIM CORN BALL', 640, 709);
  s.ui = ui;
}
export function drawHowTo(ctx, s) {
  ctx.fillStyle = 'rgba(34,17,9,0.55)'; ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  card(ctx, 340, 90, 600, 540, '#fff8e7');
  inkText(ctx, 'HOW TO PLAY', 640, 140, 36, '#d92b1f', 900, 'center');
  const lines = [
    ['[←/→] or [A/D]', 'Run left and right'],
    ['[SPACE]', 'Jump / Flutter (press twice in the air)'],
    ['[↓] or [S]', 'Slide under knives and low beams'],
    ['[SHIFT]', 'Dash — costs stamina, dodges a lunge'],
    ['[E]', 'Hide at a table, hay bale or barrel'],
    ['[CLICK] / [Q]', 'Toss a corn cob — lures Thatch away'],
    ['[P] / [ESC]', 'Pause   ·   [M] Mute   ·   [R] Restart level'],
    ['', ''],
    ['GOAL', 'Reach the glowing EXIT door in all 8 levels'],
    ['BEFORE', 'Dinner at 4:00 PM. Don\'t get caught,'],
    ['', 'don\'t touch the oven blast or a knife!'],
    ['CLOSE SHAVE', 'Dodge a knife or lunge by a whisker: +600'],
  ];
  let y = 180;
  for (const [k, v] of lines) { text(ctx, k, 380, y, 16, '#d92b1f', 900); text(ctx, v, 620, y, 16, INK, 700); y += 30; }
  s.ui = { back: button(ctx, 540, 560, 200, 48, 'BACK', true, false) };
}
export function drawPause(ctx, s) {
  ctx.fillStyle = 'rgba(34,17,9,0.5)'; ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  card(ctx, 440, 150, 400, 380, '#fff8e7');
  inkText(ctx, 'PAUSED', 640, 210, 40, '#d92b1f', 900, 'center');
  s.ui = {
    resume: button(ctx, 490, 240, 300, 48, 'RESUME', true, false),
    restart: button(ctx, 490, 300, 300, 48, 'RESTART LEVEL [R]', false, false),
    howto: button(ctx, 490, 360, 300, 48, 'HOW TO PLAY', false, false),
    mute: button(ctx, 490, 420, 300, 48, s.audio.muted ? 'MUTE AUDIO [M] · OFF' : 'MUTE AUDIO [M] · ON', false, false),
    menu: button(ctx, 490, 480, 300, 48, 'MAIN MENU', false, false),
  };
}
export function drawClear(ctx, s) {
  ctx.fillStyle = 'rgba(34,17,9,0.35)'; ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  card(ctx, 340, 200, 600, 260, '#fff8e7');
  inkText(ctx, '✓ LEVEL ' + s.level.n + ' CLEARED!', 640, 268, 40, '#3f7a3a', 900, 'center');
  text(ctx, '+1,000 PTS  ·  +25 s before dinner', 640, 306, 20, INK, 800, 'center');
  text(ctx, s.level.n < 8 ? 'ENTERING LEVEL ' + (s.level.n + 1) + '/8: ' + LEVELS[s.level.n].name : 'THAT WAS THE LAST LEVEL!', 640, 344, 18, '#d92b1f', 800, 'center');
  text(ctx, 'Press [SPACE] to continue', 640, 396, 15, INK, 700, 'center');
}
export function drawCaught(ctx, s) {
  ctx.fillStyle = 'rgba(34,17,9,0.6)'; ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  card(ctx, 340, 150, 600, 400, '#fff8e7');
  inkText(ctx, 'CAUGHT!', 640, 218, 52, '#d92b1f', 900, 'center');
  text(ctx, 'Farmer Thatch got Chester... dinner is at 4:00 PM!', 640, 256, 17, INK, 700, 'center');
  text(ctx, 'Score: ' + fmtScore(Math.floor(s.score)) + '   ·   Level ' + s.level.n + '/8   ·   Close shaves: ' + s.combo.closeShaves, 640, 300, 17, INK, 800, 'center');
  text(ctx, 'Best: ' + fmtScore(s.best), 640, 330, 16, INK, 700, 'center');
  s.ui = {
    again: button(ctx, 440, 370, 400, 56, '↻  PLAY AGAIN [R]', true, false),
    menu: button(ctx, 440, 440, 400, 56, 'MAIN MENU', false, false),
  };
}
export function drawEscaped(ctx, s) {
  drawScenery(ctx, LEVELS[7], 1.2, 0);
  card(ctx, 290, 110, 700, 500, '#fff8e7');
  inkText(ctx, 'ESCAPED!', 640, 178, 64, '#3f7a3a', 900, 'center', 8);
  text(ctx, 'PARDONED!', 640, 214, 24, '#d92b1f', 900, 'center');
  const rows = [
    ['Final score', fmtScore(Math.floor(s.score))], ['Distance escaped', '1,340 m'], ['Close shaves', String(s.combo.closeShaves)],
    ['Time before 4:00 PM', s.clockMin < 240 ? Math.round(240 - s.clockMin) + ' min to spare' : 'Just in time!'],
    ['Stars', '★★★  Golden Ribbon'], ['Unlocked perk', '★ Golden Ribbon — Score ×1.25'],
    ['Caught', String(s.caughtCount) + ' time(s)'], ['Escaped', '8 / 8 levels'],
  ];
  let y = 248;
  for (const [k, v] of rows) { text(ctx, k, 360, y, 17, INK, 700); text(ctx, v, 920, y, 17, '#d92b1f', 800, 'right'); y += 32; }
  s.ui = {
    again: button(ctx, 390, 520, 200, 52, '↻  PLAY AGAIN [R]', true, false),
    menu: button(ctx, 690, 520, 200, 52, 'MAIN MENU', false, false),
  };
  drawChester(ctx, { x: 640, y: 640, face: 1, flutter: false, onGround: true }, 1.2);
}
