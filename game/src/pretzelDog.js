// Pretzel — redrawn to match a proper cartoon dachshund: long low body, short legs,
// long floppy ears, long snout, tail up. Anchor: body centre (0,0), feet ~+20.
import { INK } from './config.js';
export function drawPretzel(ctx, p, t) {
  ctx.save(); ctx.translate(p.x, p.y);
  if (p.dir < 0) ctx.scale(-1, 1);
  const wag = Math.sin(t * 12) * 0.4, run = Math.sin(t * 14) * 3;
  // tail, up and wagging
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, -6); ctx.quadraticCurveTo(-42, -18 + wag * 6, -36, -28 + wag * 8); ctx.stroke();
  ctx.strokeStyle = '#a06a35'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-30, -6); ctx.quadraticCurveTo(-42, -18 + wag * 6, -36, -28 + wag * 8); ctx.stroke();
  // long low body + lighter belly
  ctx.fillStyle = '#a06a35'; ctx.beginPath(); ctx.ellipse(0, 0, 32, 13, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#c98a4b'; ctx.beginPath(); ctx.ellipse(2, 6, 24, 7, 0, 0, 7); ctx.fill();
  // short legs
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-20, 10); ctx.lineTo(-20 + run, 20); ctx.moveTo(-8, 11); ctx.lineTo(-8 - run, 20); ctx.moveTo(14, 11); ctx.lineTo(14 + run, 20); ctx.moveTo(24, 10); ctx.lineTo(24 - run, 20); ctx.stroke();
  // head + long snout
  ctx.fillStyle = '#a06a35'; ctx.beginPath(); ctx.arc(30, -10, 12, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#8a5230'; ctx.beginPath(); ctx.ellipse(42, -8, 11, 7, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(52, -10, 3.5, 0, 7); ctx.fill();
  // long floppy ear
  ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.ellipse(26, -6, 6, 11, 0.5, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  // eye + tongue when barking
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(32, -14, 2.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(33, -15, 1, 0, 7); ctx.fill();
  if (p.bark > 0) {
    ctx.fillStyle = '#e5534b'; ctx.beginPath(); ctx.ellipse(44, 0, 6, 3, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 18px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeText('YIP!', 56, -32); ctx.fillText('YIP!', 56, -32);
  }
  ctx.restore();
}
