// Chester — redrawn to match the top-1 reference: clean side-profile cartoon turkey.
// Plump brown body, layered fanned tail, striped wing, cream head, red wattle, orange beak.
// No spectacles, no ribbon — neat like the reference. Anchor: body centre (0,0), feet ~+38.
import { INK } from './config.js';
export function drawChester(ctx, c, t) {
  ctx.save(); ctx.translate(c.x, c.y);
  if (c.face < 0) ctx.scale(-1, 1);
  const bob = c.onGround ? Math.sin(t * 10) * 1.5 : 0;
  const flap = c.flutter ? Math.sin(t * 24) * 0.55 : Math.sin(t * 5) * 0.12;
  // ---- fanned tail, behind the body: 5 long rounded feathers, layered colours
  const tailCols = ['#6e3d1e', '#8a5230', '#a0522d', '#d2691e', '#e8a33c'];
  for (let i = 0; i < 5; i++) {
    const ang = -1.15 + i * 0.32;
    ctx.save(); ctx.translate(-22, -6 + bob * 0.5); ctx.rotate(ang);
    ctx.fillStyle = tailCols[i];
    ctx.beginPath(); ctx.ellipse(0, -30, 11, 32, 0, 0, 7); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = i < 2 ? '#5a3016' : '#f6b73c';
    ctx.beginPath(); ctx.ellipse(0, -52, 6, 12, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  // ---- legs + feet (thin orange, 3 toes)
  ctx.strokeStyle = '#e8862a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  const step = c.onGround ? Math.sin(t * 10) * 4 : 0;
  ctx.beginPath(); ctx.moveTo(-10, 24); ctx.lineTo(-12 + step, 38); ctx.moveTo(10, 24); ctx.lineTo(12 - step, 38); ctx.stroke();
  ctx.lineWidth = 3;
  for (const fx of [-12 + step, 12 - step]) {
    ctx.beginPath(); ctx.moveTo(fx, 38); ctx.lineTo(fx - 6, 42); ctx.moveTo(fx, 38); ctx.lineTo(fx, 43); ctx.moveTo(fx, 38); ctx.lineTo(fx + 6, 42); ctx.stroke();
  }
  // ---- body: plump oval + lighter belly
  ctx.fillStyle = '#8a5230'; ctx.beginPath(); ctx.ellipse(0, 0, 36, 30, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#c98a4b'; ctx.beginPath(); ctx.ellipse(8, 10, 22, 16, 0, 0, 7); ctx.fill();
  // ---- wing: dark, raised in flutter, with 3 feather stripes
  ctx.save(); ctx.translate(-2, -4); ctx.rotate(-0.55 - flap);
  ctx.fillStyle = '#6e3d1e'; ctx.beginPath(); ctx.ellipse(-16, 0, 26, 12, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#4a2410'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-30 + i * 7, -6); ctx.quadraticCurveTo(-26 + i * 7, 2, -30 + i * 7, 8); ctx.stroke(); }
  ctx.restore();
  // ---- neck + cream head
  ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.ellipse(24, -26 + bob, 10, 16, 0.3, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#f2e3c6'; ctx.beginPath(); ctx.arc(30, -40 + bob, 16, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // beak: pointed orange, with a red snood draped over it
  ctx.fillStyle = '#f07b1d'; ctx.beginPath(); ctx.moveTo(42, -44 + bob); ctx.lineTo(58, -38 + bob); ctx.lineTo(42, -32 + bob); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#e5534b'; ctx.beginPath(); ctx.ellipse(44, -42 + bob, 4, 8, 0.4, 0, 7); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
  // big panicked eye, looking forward/up
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(32, -46 + bob, 6.5, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(34, -46 + bob, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(35, -48 + bob, 1.2, 0, 7); ctx.fill();
  // wattle: two red lobes under the beak
  ctx.fillStyle = '#e5534b';
  ctx.beginPath(); ctx.ellipse(36, -26 + bob, 5, 9, 0.2, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(42, -24 + bob, 4, 7, -0.2, 0, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}
