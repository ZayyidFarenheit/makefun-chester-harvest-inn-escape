// Leaves, embers, steam, feathers, confetti + comic callouts.
import { INK } from './config.js';
export function newParticles() { return { list: [], leaves: [], embers: [] }; }
export function burst(p, x, y, kind, n = 12) {
  const cols = { feather: ['#fff', '#e8a33c', '#a0522d'], leaf: ['#e8622a', '#f6b73c', '#d92b1f'], ember: ['#ffd94d', '#f07b1d'], steam: ['#fff'], confetti: ['#d92b1f', '#f6b73c', '#3f7a3a', '#2e7f7a'] };
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 180;
    p.list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, life: 0.9 + Math.random() * 0.6, kind, col: cols[kind][i % cols[kind].length], r: 3 + Math.random() * 5 });
  }
}
export function stepParticles(p, dt, t) {
  for (const q of p.list) { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 260 * dt; }
  p.list = p.list.filter(q => q.life > 0);
  if (Math.random() < dt * 6) p.leaves.push({ x: 1280 + 20, y: 60 + Math.random() * 300, vx: -40 - Math.random() * 40, vy: 30 + Math.random() * 30, r: Math.random() * 6, col: ['#e8622a', '#f6b73c', '#d92b1f'][Math.floor(Math.random() * 3)], rot: Math.random() * 6 });
  for (const l of p.leaves) { l.x += l.vx * dt; l.y += l.vy * dt + Math.sin(t * 3 + l.rot) * 12 * dt; }
  p.leaves = p.leaves.filter(l => l.x > -30);
  if (Math.random() < dt * 8) p.embers.push({ x: 900 + Math.random() * 260, y: 560, vy: -50 - Math.random() * 60, life: 1.4, r: 2 + Math.random() * 3 });
  for (const e of p.embers) { e.y += e.vy * dt; e.life -= dt; }
  p.embers = p.embers.filter(e => e.life > 0);
}
export function drawParticles(ctx, p, t) {
  for (const l of p.leaves) { ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.rot + t); ctx.fillStyle = l.col; ctx.beginPath(); ctx.ellipse(0, 0, 8, 5, 0, 0, 7); ctx.fill(); ctx.restore(); }
  for (const e of p.embers) { ctx.globalAlpha = Math.max(0, e.life); ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  for (const q of p.list) {
    ctx.globalAlpha = Math.max(0, q.life);
    if (q.kind === 'feather') { ctx.fillStyle = q.col; ctx.beginPath(); ctx.ellipse(q.x, q.y, q.r + 4, q.r, q.x * 0.01, 0, 7); ctx.fill(); }
    else { ctx.fillStyle = q.col; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
}
export function callout(ctx, s, x, y, color = '#d92b1f', size = 34) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04);
  ctx.font = '900 ' + size + 'px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
}
