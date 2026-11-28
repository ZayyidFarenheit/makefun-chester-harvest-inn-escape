// Oven blasts, dropping + sliding carving knives, carts, pots, gravy slicks.
import { INK, FIELD } from './config.js';
export function spawnKnifeDrop(knives, x, level) { knives.push({ kind: 'drop', x, y: 150, vy: 0, telegraph: 0.7, w: 26, h: 110, done: false }); }
export function spawnKnifeSlide(knives, y, dir) { knives.push({ kind: 'slide', x: dir > 0 ? -60 : FIELD.width + 60, y, vx: dir * 420, w: 110, h: 26, done: false }); }
export function updateKnives(knives, dt) {
  for (const k of knives) {
    if (k.telegraph > 0) { k.telegraph -= dt; continue; }
    if (k.kind === 'drop') { k.vy += 1400 * dt; k.y += k.vy * dt; if (k.y > FIELD.groundY - 20) { k.y = FIELD.groundY - 20; k.stuck = (k.stuck || 0) + dt; if (k.stuck > 1.2) k.done = true; } }
    else { k.x += k.vx * dt; if (k.x < -140 || k.x > FIELD.width + 140) k.done = true; }
  }
  return knives.filter(k => !k.done);
}
export function drawKnife(ctx, k, t) {
  ctx.save();
  if (k.telegraph > 0) {
    ctx.strokeStyle = '#d92b1f'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(k.x, 150); ctx.lineTo(k.x, FIELD.groundY); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = 0.5 + Math.sin(t * 12) * 0.3;
  }
  if (k.kind === 'drop') {
    ctx.translate(k.x, k.y);
    ctx.fillStyle = '#7a4a26'; ctx.fillRect(-7, -52, 14, 26); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(-7, -52, 14, 26);
    ctx.fillStyle = '#e8edf2'; ctx.beginPath(); ctx.moveTo(-11, -26); ctx.lineTo(0, 58); ctx.lineTo(11, -26); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(0, 30); ctx.lineTo(2, -22); ctx.closePath(); ctx.fill();
  } else {
    ctx.translate(k.x, k.y);
    ctx.fillStyle = '#7a4a26'; ctx.fillRect(-58, -8, 26, 16); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(-58, -8, 26, 16);
    ctx.fillStyle = '#e8edf2'; ctx.beginPath(); ctx.moveTo(-32, -10); ctx.lineTo(52, 0); ctx.lineTo(-32, 10); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(k.x - 70, k.y, 26, -1.2, 1.2); ctx.stroke();
  }
  ctx.restore();
}
export function drawOvenBlastBanner(ctx, t) {
  ctx.save(); ctx.translate(640, 302); ctx.rotate(-0.03 + Math.sin(t * 3) * 0.01);
  ctx.font = '900 64px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.strokeText('OVEN BLAST!', 0, 0);
  ctx.fillStyle = '#d92b1f'; ctx.fillText('OVEN BLAST!', 0, 0); ctx.restore();
}
export function drawHideTable(ctx, x, y, label) {
  ctx.fillStyle = '#fff8e7'; ctx.beginPath(); ctx.ellipse(x, y, 78, 16, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#e58aa0'; ctx.fillRect(x - 78, y + 12, 156, 58); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(x - 78, y + 12, 156, 58);
  ctx.fillStyle = INK; ctx.font = '900 22px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, x, y + 48);
  ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(x - 52, y - 6, 14, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
}
export function drawExitDoor(ctx, x, y, t) {
  const glow = 0.6 + Math.sin(t * 4) * 0.25;
  ctx.save(); ctx.globalAlpha = glow; ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(x, y - 40, 66, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#3f7a3a'; ctx.fillRect(x - 46, y - 110, 92, 110); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(x - 46, y - 110, 92, 110);
  ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(x, y - 55, 22, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.font = '900 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('EXIT: MAPLE', x, y - 128); ctx.fillText('WOODS →', x, y + 22);
}
