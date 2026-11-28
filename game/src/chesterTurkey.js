// Chester — plump illustrated turkey: spectacles, gold ribbon, fanned tail, panic eyes.
import { INK } from './config.js';
export function drawChester(ctx, c, t) {
  ctx.save(); ctx.translate(c.x, c.y);
  if (c.face < 0) ctx.scale(-1, 1);
  const bob = c.onGround ? Math.sin(t * 10) * 2 : 0;
  const flap = c.flutter ? Math.sin(t * 26) * 0.9 : Math.sin(t * 6) * 0.15;
  // tail fan
  const tailCols = ['#a0522d', '#d2691e', '#e8a33c', '#2e7f7a', '#8a5230'];
  for (let i = -2; i <= 2; i++) {
    ctx.save(); ctx.rotate(i * 0.34 - 0.5); ctx.fillStyle = tailCols[i + 2];
    ctx.beginPath(); ctx.ellipse(-34, -26 + bob, 12, 30, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
  }
  // body
  ctx.fillStyle = '#8a5230'; ctx.beginPath(); ctx.ellipse(0, 0, 34, 30, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#a06a35'; ctx.beginPath(); ctx.ellipse(6, 8, 22, 18, 0, 0, 7); ctx.fill();
  // wing (fluttering)
  ctx.save(); ctx.translate(-6, -4); ctx.rotate(-0.5 - flap);
  ctx.fillStyle = '#6e3d1e'; ctx.beginPath(); ctx.ellipse(-14, 0, 24, 11, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
  // head + spectacles
  ctx.fillStyle = '#c98a4b'; ctx.beginPath(); ctx.arc(26, -34 + bob, 17, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.moveTo(40, -36 + bob); ctx.lineTo(54, -30 + bob); ctx.lineTo(40, -26 + bob); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  // panicked eyes tracking hazard (look toward face dir + up when fluttering)
  const look = c.flutter ? -4 : 2;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(22, -40 + bob, 7, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(34, -40 + bob, 7, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(24 + look, -40 + bob, 3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(36 + look, -40 + bob, 3, 0, 7); ctx.fill();
  // spectacles
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(22, -40 + bob, 9, 0, 7); ctx.arc(34, -40 + bob, 9, 0, 7); ctx.moveTo(31, -40 + bob); ctx.lineTo(25, -40 + bob); ctx.stroke();
  // wattle + ribbon
  ctx.fillStyle = '#e5534b'; ctx.beginPath(); ctx.ellipse(30, -20 + bob + Math.sin(t * 8) * 2, 6, 10, 0.3, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#f6b73c'; ctx.fillRect(-4, 22, 22, 7); ctx.beginPath(); ctx.moveTo(-4, 22); ctx.lineTo(-14, 18); ctx.lineTo(-14, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  // feet
  ctx.strokeStyle = '#f07b1d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, 28); ctx.lineTo(-10, 38); ctx.moveTo(8, 28); ctx.lineTo(10, 38); ctx.stroke();
  ctx.restore();
}
