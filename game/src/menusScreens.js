// Menus & end screens: main menu diorama, pause, how-to, level-clear, caught, escaped.
import { FIELD, INK, clockText, fmtScore } from './config.js';
import { LEVELS, PERKS } from './levelsData.js';
import { card, text, inkText, rr, bubble } from './drawPrimitives.js';
import { drawChester } from './chesterTurkey.js';
import { drawHector } from './hectorFarmerAI.js';
import { drawPretzel } from './pretzelDog.js';
import { drawScenery } from './innScenery.js';
import { loadPerks } from './innPerksSave.js';

function button(ctx, x, y, w, h, label, active, big) {
  rr(ctx, x, y, w, h, 12); ctx.fillStyle = active ? '#ffd94d' : '#fff8e7'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + (big ? 9 : 6), big ? 24 : 16, INK, 900, 'center');
  return { x, y, w, h, label };
}
export function drawMenu(ctx, s, t) {
  drawScenery(ctx, LEVELS[6], t, 0);
  // diorama: big Chester left, Hector right
  drawChester(ctx, { x: 210, y: 520, face: 1, flutter: false, onGround: true }, t);
  drawHector(ctx, { x: 1060, y: 578, dir: -1, state: 'CHASING', t: 0 }, t);
  drawPretzel(ctx, { x: 930, y: 620, dir: -1, bark: 1 }, t);
  ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = '#fff8e7'; ctx.fillRect(0, 0, FIELD.width, FIELD.height); ctx.restore();
  // title
  inkText(ctx, 'NO GRAVY FOR CHESTER!', 640, 108, 58, '#d92b1f', 900, 'center', 8);
  text(ctx, 'Illustrated 8-Level Harvest Inn Escape  ·  5-State Farmer Thatch AI  ·  425°F Oven Blasts', 640, 140, 17, INK, 700, 'center');
  const ui = {};
  ui.modeStory = button(ctx, 340, 168, 200, 44, 'STORY · 8 LEVELS', s.mode === 'story', false);
  ui.modeEndless = button(ctx, 550, 168, 200, 44, 'ENDLESS RUSH', s.mode === 'endless', false);
  ui.modeStealth = button(ctx, 760, 168, 200, 44, 'STEALTH · 1 LIFE ×2', s.mode === 'stealth', false);
  text(ctx, 'CHOOSE YOUR LEVEL', 640, 248, 16, '#8a6a3a', 800, 'center');
  ui.levels = [];
  LEVELS.forEach((L, i) => {
    const x = 340 + (i % 8) * 76, y = 258;
    const b = button(ctx, x, y, 64, 48, String(L.n), s.level.n === L.n, false);
    ui.levels.push(b);
    text(ctx, L.sub, x + 32, y + 66, 9, INK, 700, 'center');
  });
  ui.howto = button(ctx, 340, 340, 200, 44, 'HOW TO PLAY', false, false);
  ui.perks = button(ctx, 550, 340, 200, 44, 'INN PERKS (' + loadPerks().length + '/6)', false, false);
  ui.mute = button(ctx, 760, 340, 200, 44, s.audio.muted ? 'SOUND: OFF [M]' : 'SOUND: ON [M]', false, false);
  ui.start = button(ctx, 440, 404, 400, 64, '▶  START ESCAPE', true, true);
  text(ctx, 'Best score: ' + fmtScore(s.best) + '   ·   Dinner at 4:00 PM — escape before the feast!', 640, 500, 15, INK, 700, 'center');
  text(ctx, 'Perks: ' + PERKS.map(p => (loadPerks().includes(p.id) ? '★ ' : '☆ ') + p.name).join('  ·  '), 640, 528, 12, '#8a6a3a', 700, 'center');
  // mini Chester + Hector strip at bottom
  drawChester(ctx, { x: 180, y: 610, face: 1, flutter: false, onGround: true }, t);
  drawHector(ctx, { x: 1100, y: 578, dir: -1, state: 'PATROL', t: 0 }, t);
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
  inkText(ctx, 'ESCAPED ALL 8 LEVELS!', 640, 168, 44, '#3f7a3a', 900, 'center');
  text(ctx, 'DINNER TABLE EMPTY!', 640, 202, 22, '#d92b1f', 900, 'center');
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
