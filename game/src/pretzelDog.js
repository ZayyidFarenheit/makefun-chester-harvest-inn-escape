// Pretzel — speedy little farm dachshund, barks YIP! and sniffs hiding spots.
import { INK } from './config.js';
export function drawPretzel(ctx, p, t) {
  ctx.save(); ctx.translate(p.x, p.y);
  if (p.dir < 0) ctx.scale(-1, 1);
  const wag = Math.sin(t * 12) * 0.5;
  ctx.fillStyle = '#a06a35'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 13, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#8a5230'; ctx.beginPath(); ctx.ellipse(28, -10, 13, 11, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.ellipse(38, -12, 7, 9, 0.4, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(31, -13, 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#e5534b'; ctx.beginPath(); ctx.ellipse(42, -4, 5, 3, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-28, -6); ctx.quadraticCurveTo(-40, -16 + wag * 8, -34, -24 + wag * 6); ctx.stroke();
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 10); ctx.lineTo(-18, 20); ctx.moveTo(18, 10); ctx.lineTo(18, 20); ctx.stroke();
  ctx.restore();
  if (p.bark > 0) {
    ctx.fillStyle = '#fff'; ctx.font = '900 18px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeText('YIP!', p.x + 52, p.y - 34); ctx.fillText('YIP!', p.x + 52, p.y - 34);
  }
}
