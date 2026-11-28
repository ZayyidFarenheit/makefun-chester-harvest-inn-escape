// Top-1 HUD: score card left, progress centre, clock + Farmer portrait right, key ribbon bottom.
import { INK, FIELD, clockText, fmtScore } from './config.js';
import { TRACK } from './levelsData.js';
import { card, text, inkText, rr } from './drawPrimitives.js';
import { noiseLabel } from './stealthNoise.js';
import { AI_STATES } from './hectorFarmerAI.js';

export function drawHUD(ctx, s, t) {
  // --- top-left score card (matches top-1: SCORE, CLOSE CALLS, STAMINA, NOISE, CORN COBS)
  card(ctx, 14, 10, 252, 168, '#fff8e7');
  text(ctx, 'SCORE', 28, 32, 15, '#8a6a3a', 800);
  inkText(ctx, fmtScore(Math.floor(s.score)), 28, 74, 40, '#d92b1f', 900);
  text(ctx, 'CLOSE CALLS ×' + s.combo.closeShaves, 28, 100, 16, '#d92b1f', 800);
  ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.arc(196, 94, 8, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, String(s.coins), 210, 100, 16, INK, 800);
  text(ctx, 'STAMINA', 28, 124, 13, INK, 800);
  rr(ctx, 96, 112, 150, 12, 6); ctx.fillStyle = '#e8dcc0'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, 96, 112, 150 * Math.max(0, s.stamina / 100), 12, 6); ctx.fillStyle = s.stamina > 30 ? '#3f7a3a' : '#d92b1f'; ctx.fill();
  text(ctx, 'NOISE', 28, 146, 13, INK, 800);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(100, 146); ctx.lineTo(108, 134); ctx.lineTo(116, 146); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = s.noise > i * 0.33 ? INK : '#c9b896'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(122, 140, 5 + i * 5, -1, 1); ctx.stroke(); }
  text(ctx, noiseLabel(s.noise), 168, 146, 13, s.noise > 0.6 ? '#d92b1f' : '#3f7a3a', 800);
  text(ctx, 'CORN COBS', 28, 168, 13, INK, 800);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = i < s.corn ? '#f6b73c' : '#e8dcc0'; ctx.beginPath(); ctx.ellipse(118 + i * 22, 162, 8, 12, 0.3, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
  text(ctx, '×' + s.corn, 196, 168, 15, INK, 800);
  // --- top-centre progress track
  card(ctx, 380, 10, 520, 62, '#fff8e7');
  const xs = [410, 530, 650, 770, 880];
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xs[0], 34); ctx.lineTo(xs[4], 34); ctx.stroke();
  TRACK.forEach((name, i) => {
    const x = xs[i], done = s.trackIdx > i, cur = s.trackIdx === i;
    ctx.fillStyle = done ? '#3f7a3a' : cur ? '#d92b1f' : '#e8dcc0'; ctx.beginPath(); ctx.arc(x, 34, cur ? 9 : 7, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    text(ctx, name, x, 58, 11, cur ? '#d92b1f' : INK, cur ? 900 : 700, 'center');
  });
  text(ctx, Math.round(s.dist) + ' m to freedom', 640, 90, 17, '#d92b1f', 800, 'center');
  // escape plan pill
  card(ctx, 470, 102, 340, 30, '#ffe9b8');
  text(ctx, 'ESCAPE PLAN ' + s.planDone + '/3 · ' + s.level.plan, 618, 123, 13, INK, 800, 'center');
  for (let i = 0; i < 3; i++) { ctx.fillStyle = i < s.planDone ? '#3f7a3a' : '#fff'; ctx.beginPath(); ctx.arc(768 + i * 16, 117, 7, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); if (i < s.planDone) { ctx.fillStyle = '#fff'; ctx.font = '900 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✓', 790 + i * 16, 119); } }
  // --- top-right lives + clock + farmer portrait
  card(ctx, 1020, 10, 246, 62, '#fff8e7');
  text(ctx, 'LIVES', 1034, 32, 14, INK, 800);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i < s.lives ? '#c96a1e' : '#fff'; ctx.beginPath(); ctx.ellipse(1108 + i * 26, 28, 8, 12, 0.3, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(1036, 52, 13, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1036, 52); ctx.lineTo(1036, 43); ctx.lineTo(1043, 52); ctx.stroke();
  text(ctx, clockText(s.clockMin), 1056, 58, 20, INK, 900);
  text(ctx, '· dinner at 4:00', 1150, 58, 12, '#a3160e', 700);
  card(ctx, 1020, 80, 246, 104, '#fff8e7');
  ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.arc(1062, 126, 30, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#e8b98a'; ctx.beginPath(); ctx.arc(1062, 130, 16, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.ellipse(1062, 112, 24, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
  text(ctx, 'FARMER THATCH', 1100, 106, 14, INK, 800);
  text(ctx, s.hector.state, 1100, 130, 20, '#d92b1f', 900);
  text(ctx, s.hector.state === 'LUNGE!' ? 'winding up...' : s.hector.state === 'CHASING' ? 'after you!' : s.hector.state === 'SEARCHING' ? 'where are you?' : 'on patrol', 1100, 150, 12, INK, 700);
  // NEAR / FAR meter
  rr(ctx, 1100, 158, 140, 8, 4); ctx.fillStyle = '#e8dcc0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  const near = 1 - Math.min(1, s.hector.dist / 600);
  rr(ctx, 1100, 158, 140 * near, 8, 4); ctx.fillStyle = '#f6b73c'; ctx.fill();
  text(ctx, 'NEAR', 1100, 180, 10, INK, 700); text(ctx, 'FAR', 1240, 180, 10, INK, 700, 'right');
  // --- Hector AI strip (top-centre, below plan pill)
  const aiY = 138;
  AI_STATES.forEach((st, i) => {
    const x = 380 + i * 104, on = s.hector.state === st;
    rr(ctx, x, aiY, 98, 24, 7); ctx.fillStyle = on ? (st === 'LUNGE!' ? '#d92b1f' : '#ffd94d') : '#fff8e7'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    text(ctx, st, x + 49, aiY + 17, 12, on && st === 'LUNGE!' ? '#fff' : INK, on ? 900 : 700, 'center');
  });
  // --- missions checklist (left, under score card)
  card(ctx, 14, 186, 252, 118, 'rgba(255,248,231,0.94)');
  text(ctx, 'MISSIONS', 28, 208, 13, '#8a6a3a', 800);
  s.missions.forEach((m, i) => {
    text(ctx, (m.done ? '☑ ' : '☐ ') + m.text, 28, 232 + i * 20, 13, m.done ? '#3f7a3a' : INK, 700);
  });
  // --- dodge bar (only during lunge windup)
  if (s.hector.state === 'LUNGE!') {
    card(ctx, 380, 196, 520, 62, '#fff8e7');
    text(ctx, 'DODGE THE LUNGE!', 400, 224, 20, INK, 900);
    text(ctx, Math.max(0, s.hector.windup).toFixed(1) + ' s', 860, 224, 20, INK, 900, 'right');
    rr(ctx, 400, 232, 480, 10, 5); ctx.fillStyle = '#e8dcc0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    rr(ctx, 400, 232, 480 * Math.max(0, s.hector.windup / 0.85), 10, 5); ctx.fillStyle = '#d92b1f'; ctx.fill();
    text(ctx, '▲ FLUTTER  ·  ▼ SLIDE  ·  ⇧ DASH', 640, 254, 14, INK, 800, 'center');
  }
  // --- bottom key ribbon
  ctx.fillStyle = 'rgba(34,17,9,0.92)'; ctx.fillRect(0, 688, FIELD.width, 32);
  ctx.fillStyle = '#fff8e7'; ctx.font = '700 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('[←/→] RUN   ·   [SPACE] JUMP/FLUTTER   ·   [↓] SLIDE   ·   [SHIFT] DASH   ·   [E] HIDE   ·   [MOUSE] AIM + CLICK THROW CORN   ·   [P] PAUSE', 640, 709);
}
