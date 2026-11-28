// Buster the Bloodhound — redrawn to match the PLUCK & RUN reference: a big tan
// bloodhound with long droopy ears, a long snout, jowls and a wagging tail.
// Taller and longer than the old dachshund; anchor: body centre (0,0), feet ~+26.
import { INK } from './config.js';
export function drawBuster(ctx, p, t) {
  ctx.save(); ctx.translate(p.x, p.y);
  if (p.dir < 0) ctx.scale(-1, 1);
  const wag = Math.sin(t * 12) * 0.4, run = Math.sin(t * 14) * 4;
  // tail, up and wagging, white tip
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-44, -10); ctx.quadraticCurveTo(-62, -26 + wag * 7, -54, -40 + wag * 9); ctx.stroke();
  ctx.strokeStyle = '#c98a4b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-44, -10); ctx.quadraticCurveTo(-62, -26 + wag * 7, -54, -40 + wag * 9); ctx.stroke();
  ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(-54, -40 + wag * 9, 4, 0, 7); ctx.fill();
  // long body + darker saddle + lighter belly
  ctx.fillStyle = '#c98a4b'; ctx.beginPath(); ctx.ellipse(0, 0, 48, 19, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#a06a35'; ctx.beginPath(); ctx.ellipse(-6, -10, 36, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.ellipse(2, 9, 36, 9, 0, 0, 7); ctx.fill();
  // long legs
  ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-30, 12); ctx.lineTo(-30 + run, 26); ctx.moveTo(-12, 14); ctx.lineTo(-12 - run, 26); ctx.moveTo(20, 14); ctx.lineTo(20 + run, 26); ctx.moveTo(34, 12); ctx.lineTo(34 - run, 26); ctx.stroke();
  // head + long snout + big black nose
  ctx.fillStyle = '#c98a4b'; ctx.beginPath(); ctx.arc(46, -14, 16, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#a06a35'; ctx.beginPath(); ctx.ellipse(62, -10, 16, 10, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(76, -13, 5.5, 4.5, 0, 0, 7); ctx.fill();
  // jowls: loose skin under the jaw
  ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.ellipse(56, 0, 12, 6, 0.2, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  // long droopy ears, dark brown, hanging past the jaw
  ctx.fillStyle = '#6e4423';
  ctx.beginPath(); ctx.ellipse(38, -4, 8, 18, 0.25, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  // sad bloodhound eye + brow
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(48, -20, 5, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(49, -20, 2.6, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, -28); ctx.quadraticCurveTo(48, -30, 56, -27); ctx.stroke();
  // tongue + WOOF! when barking
  if (p.bark > 0) {
    ctx.fillStyle = '#e5534b'; ctx.beginPath(); ctx.ellipse(62, 2, 8, 4, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 20px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeText('WOOF!', 78, -40); ctx.fillText('WOOF!', 78, -40);
  }
  ctx.restore();
}
