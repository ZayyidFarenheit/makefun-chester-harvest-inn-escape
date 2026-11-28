// Tiny inked storybook drawing helpers — every shape gets a dark-espresso outline.
import { INK } from './config.js';
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export function card(ctx, x, y, w, h, fill = '#fff8e7', lw = 3) {
  rr(ctx, x, y, w, h, 12); ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
}
export function text(ctx, s, x, y, size, color = INK, weight = 800, align = 'left', font = '"Trebuchet MS", system-ui, sans-serif') {
  ctx.font = weight + ' ' + size + 'px ' + font; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
export function inkText(ctx, s, x, y, size, color, weight = 900, align = 'left', outline = 5) {
  ctx.font = weight + ' ' + size + 'px "Trebuchet MS", system-ui, sans-serif'; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round'; ctx.lineWidth = outline; ctx.strokeStyle = INK; ctx.strokeText(s, x, y);
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
export function star(ctx, cx, cy, r, color, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
}
export function exclaimStar(ctx, x, y, s = 1) {
  star(ctx, x, y, 34 * s, '#ffd94d', 8);
  text(ctx, '!', x, y + 13 * s, 40 * s, '#d92b1f', 900, 'center');
}
export function bubble(ctx, x, y, w, h, s, tailX, tailY) {
  rr(ctx, x, y, w, h, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 18, y + h - 2); ctx.lineTo(tailX, tailY); ctx.lineTo(x + 44, y + h - 2); ctx.closePath();
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, s, x + w / 2, y + h / 2 + 5, 15, INK, 700, 'center');
}
export function keycap(ctx, x, y, label, w = null) {
  ctx.font = '800 13px "Trebuchet MS", system-ui, sans-serif';
  const ww = w ?? ctx.measureText(label).width + 14;
  rr(ctx, x, y, ww, 22, 5); ctx.fillStyle = '#fff8e7'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(label, x + ww / 2, y + 16);
  return ww;
}
