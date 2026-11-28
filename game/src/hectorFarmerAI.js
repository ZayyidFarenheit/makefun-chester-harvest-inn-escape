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
  // Farmer Thatch — redrawn to match the top-1 reference: tall and lanky, straw hat,
  // red plaid shirt, plain white apron, dark trousers, boots, carving knife raised.
  // Anchor: body centre (0,0); feet ~+52, hat top ~-88.
  ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1.2, 1.2);
  const dir = h.dir || 1; if (dir < 0) ctx.scale(-1, 1);
  const running = h.state === 'CHASING' || h.state === 'PATROL';
  const step = running ? Math.sin(t * 12) * 6 : 0;
  const lunge = h.state === 'LUNGE!' ? -10 + Math.sin(t * 30) * 2 : 0;
  // ---- legs: denim blue overalls + black boots (PLUCK & RUN farmer look)
  ctx.fillStyle = '#3a5a8a';
  ctx.beginPath(); ctx.ellipse(-8 + step * 0.5, 32, 9, 22, 0.25, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(10 - step * 0.5, 32, 9, 22, -0.25, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#221109';
  ctx.beginPath(); ctx.ellipse(-16 + step, 50, 12, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(18 - step, 50, 12, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
  // ---- red plaid shirt (torso) + rolled sleeves
  ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.ellipse(0, -8 + lunge, 30, 36, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#8a1f16'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-28, -26 + lunge); ctx.lineTo(28, -26 + lunge); ctx.moveTo(-28, -8 + lunge); ctx.lineTo(28, -8 + lunge); ctx.moveTo(-28, 10 + lunge); ctx.lineTo(28, 10 + lunge); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-12, -42 + lunge); ctx.lineTo(-12, 26 + lunge); ctx.moveTo(12, -42 + lunge); ctx.lineTo(12, 26 + lunge); ctx.stroke();
  // ---- denim overall bib + straps over the plaid shirt
  ctx.fillStyle = '#3a5a8a'; ctx.beginPath(); ctx.roundRect(-19, -4 + lunge, 38, 40, 5); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#2c4a72'; ctx.fillRect(-19, -4 + lunge, 38, 6);
  ctx.fillStyle = '#3a5a8a'; ctx.fillRect(-19, -26 + lunge, 7, 24); ctx.fillRect(12, -26 + lunge, 7, 24);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-19, -26 + lunge, 7, 24); ctx.strokeRect(12, -26 + lunge, 7, 24);
  ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.arc(-15, -24 + lunge, 3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(16, -24 + lunge, 3, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-19, 14 + lunge); ctx.lineTo(19, 14 + lunge); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-10, 20 + lunge, 20, 12, 3); ctx.stroke();
  // ---- back arm (holding a roasting fork, low)
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-24, -20 + lunge); ctx.lineTo(-40, 6); ctx.stroke();
  // ---- front arm raised, waving the carving knife
  ctx.save(); ctx.translate(24, -24 + lunge); ctx.rotate(h.state === 'LUNGE!' ? -1.9 : -1.1 + Math.sin(t * 4) * 0.08);
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -4); ctx.stroke();
  ctx.fillStyle = '#7a4a26'; ctx.fillRect(22, -9, 10, 12); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(22, -9, 10, 12);
  ctx.fillStyle = '#e8edf2'; ctx.beginPath(); ctx.moveTo(32, -11); ctx.lineTo(66, -4); ctx.lineTo(32, 2); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(36, -8); ctx.lineTo(56, -4); ctx.lineTo(36, -1); ctx.closePath(); ctx.fill();
  ctx.restore();
  // ---- face: skin, big mustache, eyes, nose
  ctx.fillStyle = '#e8b98a'; ctx.beginPath(); ctx.arc(0, -56 + lunge, 19, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-7, -62 + lunge, 3.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(7, -62 + lunge, 3.5, 0, 7); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-7, -62 + lunge, 1.8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(7, -62 + lunge, 1.8, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -58 + lunge); ctx.lineTo(-2, -52 + lunge); ctx.lineTo(2, -52 + lunge); ctx.stroke();
  // big grey-brown mustache + smile under it
  ctx.fillStyle = '#8a7a5a';
  ctx.beginPath(); ctx.ellipse(-8, -46 + lunge, 10, 4.5, -0.35, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(8, -46 + lunge, 10, 4.5, 0.35, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -40 + lunge, 7, 0.3, Math.PI - 0.3); ctx.stroke();
  // ---- straw hat: wide brim + dome + brown band
  ctx.fillStyle = '#f6d47c'; ctx.beginPath(); ctx.ellipse(0, -70 + lunge, 32, 8, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#e8c25a'; ctx.beginPath(); ctx.ellipse(0, -78 + lunge, 17, 12, 0, Math.PI, 0); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-17, -80 + lunge, 34, 5);
  ctx.restore();
  // lunge "!" star, clear of the head
  if (h.state === 'LUNGE!' || h.state === 'CHASING') {
    ctx.save(); ctx.translate(h.x + 52, h.y - 118);
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 12 : 26, a = -Math.PI / 2 + i * Math.PI / 8; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#d92b1f'; ctx.font = '900 30px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', 0, 10); ctx.restore();
  }
}
