// Farmer Thatch — 5-state AI: PATROL | SUSPICIOUS | CHASING | SEARCHING | LUNGE!
import { INK, clamp } from './config.js';
export const AI_STATES = ['PATROL', 'SUSPICIOUS', 'CHASING', 'SEARCHING', 'LUNGE!'];
export function updateHector(h, chester, noise, dt, level) {
  h.t += dt;
  const dist = Math.abs(h.x - chester.x);
  const seen = !chester.hide && dist < 420;
  if (h.state === 'LUNGE!') {
    h.windup -= dt;
    if (h.windup <= 0) { h.state = dist < 130 ? 'CHASING' : 'SEARCHING'; h.t = 0; h.missed = true; }
    return;
  }
  if (h.state === 'PATROL') {
    h.x += h.dir * h.speed * dt;
    if (h.x < 60) h.dir = 1; if (h.x > 1180) h.dir = -1;
    if (seen && (dist < 260 || noise > 0.6)) { h.state = 'SUSPICIOUS'; h.t = 0; }
  } else if (h.state === 'SUSPICIOUS') {
    h.x += Math.sign(chester.x - h.x) * h.speed * 0.5 * dt;
    if (h.t > 0.9) h.state = seen ? 'CHASING' : 'SEARCHING';
    if (!seen && h.t > 0.4) { h.state = 'PATROL'; h.t = 0; }
  } else if (h.state === 'CHASING') {
    h.x += Math.sign(chester.x - h.x) * h.speed * 1.55 * dt;
    if (chester.hide) { h.state = 'SEARCHING'; h.t = 0; }
    else if (dist < 120 && h.t > 1.2) { h.state = 'LUNGE!'; h.windup = 0.85; h.t = 0; }
    else if (dist > 520) { h.state = 'PATROL'; h.t = 0; }
  } else if (h.state === 'SEARCHING') {
    h.x += h.dir * h.speed * 0.6 * dt;
    if (h.x < 80 || h.x > 1160) h.dir *= -1;
    if (h.t > 2.2) { h.state = 'PATROL'; h.t = 0; }
    if (seen && dist < 300) { h.state = 'SUSPICIOUS'; h.t = 0; }
  }
  h.dist = dist;
}
export function drawHector(ctx, h, t) {
  ctx.save(); ctx.translate(h.x, h.y);
  const dir = h.dir || 1; if (dir < 0) ctx.scale(-1, 1);
  const run = h.state === 'CHASING' ? Math.sin(t * 14) * 4 : Math.sin(t * 3) * 1;
  const lunge = h.state === 'LUNGE!' ? -14 + Math.sin(t * 30) * 3 : 0;
  // legs
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-16, 18, 12, 34 + run * 0.3); ctx.fillRect(4, 18, 12, 34 - run * 0.3);
  // plaid vest + apron "FOUR O'CLOCK FEAST!"
  ctx.fillStyle = '#3f7a3a'; ctx.beginPath(); ctx.ellipse(0, -6 + lunge, 30, 34, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#d92b1f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-26, -22); ctx.lineTo(26, 6); ctx.moveTo(26, -22); ctx.lineTo(-26, 6); ctx.stroke();
  ctx.fillStyle = '#fff8e7'; ctx.fillRect(-20, -2 + lunge, 40, 34); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(-20, -2 + lunge, 40, 34);
  ctx.fillStyle = INK; ctx.font = '700 6px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('FOUR', 0, 8 + lunge); ctx.fillText('O\'CLOCK', 0, 16 + lunge); ctx.fillText('FEAST!', 0, 24 + lunge);
  // arm + carving knife
  ctx.save(); ctx.translate(22, -18 + lunge); ctx.rotate(h.state === 'LUNGE!' ? -1.2 : -0.5 + Math.sin(t * 4) * 0.1);
  ctx.fillStyle = '#d92b1f'; ctx.fillRect(0, -5, 26, 10); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(0, -5, 26, 10);
  ctx.fillStyle = '#e8edf2'; ctx.beginPath(); ctx.moveTo(26, -7); ctx.lineTo(58, -2); ctx.lineTo(26, 4); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#7a4a26'; ctx.fillRect(20, -6, 8, 12); ctx.restore();
  // head, hat, mustache
  ctx.fillStyle = '#e8b98a'; ctx.beginPath(); ctx.arc(0, -52 + lunge, 20, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.ellipse(0, -66 + lunge, 30, 8, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#e8c25a'; ctx.beginPath(); ctx.ellipse(0, -76 + lunge, 18, 12, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(-8, -48 + lunge, 9, 4, -0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(8, -48 + lunge, 9, 4, 0.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-7, -58 + lunge, 3.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(7, -58 + lunge, 3.5, 0, 7); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-7, -58 + lunge, 1.8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(7, -58 + lunge, 1.8, 0, 7); ctx.fill();
  ctx.restore();
  // lunge "!" star
  if (h.state === 'LUNGE!' || h.state === 'CHASING') {
    ctx.save(); ctx.translate(h.x + 44, h.y - 108);
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 12 : 26, a = -Math.PI / 2 + i * Math.PI / 8; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#d92b1f'; ctx.font = '900 30px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', 0, 10); ctx.restore();
  }
}
