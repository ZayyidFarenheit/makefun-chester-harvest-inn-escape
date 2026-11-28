// Packed festive inn scenery: wallpaper, bunting, windows, shelves, floor — per level.
import { FIELD, PALETTE, INK } from './config.js';
import { rr, star } from './drawPrimitives.js';

function wallpaper(ctx, t, warm) {
  ctx.fillStyle = warm ? '#f7c948' : '#e8a94e'; ctx.fillRect(0, 0, FIELD.width, FIELD.groundY);
  ctx.fillStyle = 'rgba(214,138,32,0.25)';
  for (let x = 0; x < FIELD.width; x += 64) for (let y = 0; y < FIELD.groundY; y += 64) {
    ctx.beginPath(); ctx.arc(x + 32, y + 32, 5, 0, 7); ctx.fill();
  }
  // sunbeams
  ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#fff2b0';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(760 + i * 90, 0); ctx.lineTo(830 + i * 90, 0); ctx.lineTo(620 + i * 90, FIELD.groundY); ctx.lineTo(540 + i * 90, FIELD.groundY); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function bunting(ctx, t) {
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 8);
  ctx.quadraticCurveTo(320, 52, 640, 14); ctx.quadraticCurveTo(960, 52, 1280, 8); ctx.stroke();
  const cols = ['#d92b1f', '#f6b73c', '#3f7a3a', '#2e7f7a', '#e58aa0'];
  for (let i = 0; i < 22; i++) {
    const x = 30 + i * 58, y = 14 + Math.sin(i * 0.55) * 16 + 14, sway = Math.sin(t * 1.4 + i) * 2;
    ctx.fillStyle = cols[i % 5]; ctx.beginPath(); ctx.moveTo(x - 13, y - 6 + sway); ctx.lineTo(x + 13, y - 6 + sway); ctx.lineTo(x, y + 20 + sway); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
  // string bulbs
  for (let i = 0; i < 12; i++) {
    const x = 60 + i * 108, y = 46 + Math.sin(i * 0.8) * 10;
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(x, y + 7, 7, 0, 7); ctx.fill(); ctx.stroke();
  }
}
function windowPane(ctx, x, y, w, h, t, sunset) {
  rr(ctx, x, y, w, h, 8); ctx.fillStyle = sunset ? '#ff9a3c' : '#ffd94d'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#c96a1e'; ctx.beginPath(); ctx.moveTo(x, y + h * 0.62); ctx.lineTo(x + w, y + h * 0.45); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8622a'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + 22 + i * 34, y + h * 0.42, 15, 0, 7); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
}
function floorTiles(ctx) {
  const y0 = FIELD.groundY, h = FIELD.height - y0;
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 ? '#fff1d6' : '#e8622a'; ctx.fillRect(i * 80, y0, 80, h);
    ctx.fillStyle = i % 2 ? '#e8622a' : '#fff1d6';
    ctx.beginPath(); ctx.moveTo(i * 80 + 40, y0); ctx.lineTo(i * 80 + 80, y0 + h / 2); ctx.lineTo(i * 80 + 40, y0 + h); ctx.lineTo(i * 80, y0 + h / 2); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(34,17,9,0.15)'; ctx.fillRect(0, y0, FIELD.width, 6);
}
function shelves(ctx, t) {
  ctx.fillStyle = '#7a4a26'; ctx.fillRect(880, 210, 300, 14); ctx.fillRect(880, 300, 300, 14);
  const jars = ['#c0392b', '#f6b73c', '#e58aa0', '#3f7a3a', '#d92b1f'];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = jars[i]; rr(ctx, 892 + i * 56, 168, 40, 42, 8); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#fff3d6'; ctx.fillRect(902 + i * 56, 182, 20, 14);
  }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.ellipse(920 + i * 62, 292, 26, 10, 0, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
}
export function ovenUnit(ctx, x, y, temp, blast, t) {
  // red brick oven, open door, dial — the right-hand anchor of the kitchen
  ctx.fillStyle = '#b03a2a'; rr(ctx, x, y, 210, 190, 10); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#8a2a1e'; ctx.fillRect(x + 12, y + 12, 186, 26);
  ctx.fillStyle = '#fff8e7'; ctx.beginPath(); ctx.arc(x + 105, y + 78, 34, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#d92b1f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 105, y + 78); ctx.lineTo(x + 128, y + 56); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = '900 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(temp + '°F', x + 105, y + 122);
  ctx.fillStyle = '#ffd94d'; rr(ctx, x + 150, y - 34, 74, 30, 8); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#d92b1f'; ctx.font = '900 17px "Trebuchet MS", sans-serif'; ctx.fillText(temp + '°F', x + 187, y - 12);
  // open door, swung out to the right of the oven like the reference
  ctx.save(); ctx.translate(x + 208, y + 82); ctx.rotate(0.12);
  ctx.fillStyle = '#d92b1f'; rr(ctx, 0, -42, 62, 92, 8); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#ffd94d'; ctx.fillRect(14, -20, 34, 48); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(14, -20, 34, 48); ctx.restore();
  // flames are drawn once by the main renderer, at the oven mouth
}
export function drawFlames(ctx, x, y, w, power, t) {
  // REAL FIRE: bright white-yellow core at the base, orange body, red tips that
  // fade out — irregular flickering tongues, no uniform humps, no black outline.
  ctx.save();
  // warm glow behind the fire
  const glow = ctx.createRadialGradient(x + w / 2, y - 50, 10, x + w / 2, y - 50, w * 0.7);
  glow.addColorStop(0, 'rgba(255,190,70,0.55)'); glow.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(x + w / 2, y - 50, w * 0.7, 130 * power, 0, 0, 7); ctx.fill();

  // one wavy silhouette per layer — vertical gradient, base hottest, tips fading
  const layers = [
    { h: 150, inset: 0, stops: [[0, '#ffd94d'], [0.45, '#f07b1d'], [0.8, '#d92b1f'], [1, 'rgba(217,43,31,0)']] },
    { h: 115, inset: 26, stops: [[0, '#fff3b0'], [0.5, '#ffd94d'], [1, 'rgba(240,123,29,0)']] },
    { h: 80, inset: 55, stops: [[0, '#ffffff'], [0.5, '#ffe98a'], [1, 'rgba(255,217,77,0)']] },
  ];
  for (const L of layers) {
    const x0 = x + L.inset, w0 = w - L.inset * 2, n = 7, base = 20;
    const grad = ctx.createLinearGradient(0, y, 0, y - L.h * power);
    for (const [o, c] of L.stops) grad.addColorStop(o, c);
    ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0, y - base);
    for (let i = 0; i < n; i++) {
      const hx0 = x0 + (i / n) * w0, hx1 = x0 + ((i + 1) / n) * w0;
      // irregular flicker: two sines out of phase so no two humps match
      const hh = L.h * (0.5 + 0.3 * Math.sin(i * 2.7 + t * 7 + L.h) + 0.2 * Math.sin(i * 5.1 - t * 11)) * power;
      const cx = (hx0 + hx1) / 2, cy = y - Math.max(30, hh);
      ctx.bezierCurveTo(hx0 + (hx1 - hx0) * 0.2, y - hh * 0.55, cx - (hx1 - hx0) * 0.15, cy, cx, cy);
      ctx.bezierCurveTo(cx + (hx1 - hx0) * 0.15, cy, hx0 + (hx1 - hx0) * 0.8, y - hh * 0.55, hx1, y - base);
    }
    ctx.lineTo(x0 + w0, y); ctx.closePath(); ctx.fill();
  }

  // tall thin tongues licking up — the part that makes it read as fire, not a hill
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) {
    const cx = x + w * (0.14 + i * 0.18) + Math.sin(t * 9 + i * 2.2) * 10;
    const th = (110 + ((i * 53) % 70)) * power, tw = 13 + (i % 2) * 5;
    const tg = ctx.createLinearGradient(0, y - 20, 0, y - th);
    tg.addColorStop(0, 'rgba(255,243,176,0.95)'); tg.addColorStop(0.55, 'rgba(255,180,60,0.75)'); tg.addColorStop(1, 'rgba(240,123,29,0)');
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(cx - tw, y - 15);
    ctx.quadraticCurveTo(cx - tw * 1.5, y - th * 0.55, cx + Math.sin(t * 8 + i) * 7, y - th);
    ctx.quadraticCurveTo(cx + tw * 1.5, y - th * 0.55, cx + tw, y - 15);
    ctx.closePath(); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';

  // rising embers
  ctx.fillStyle = '#ffd94d';
  for (let i = 0; i < 8; i++) {
    const ex = x + 40 + i * 48 + Math.sin(t * 4 + i * 1.7) * 9;
    const ey = y - 30 - ((i * 37 + t * 60) % 130);
    ctx.globalAlpha = 0.9 - ((i * 37 + t * 60) % 130) / 160;
    ctx.beginPath(); ctx.arc(ex, ey, 2.5 + (i % 2), 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

// ---- Dusk farmyard, PLUCK & RUN style: golden-hour sky, tree line, fence, dirt path.
// Painterly 2.5D depth: the title and the characters sit in front of a real place.
export function drawFarmyardDusk(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 440);
  sky.addColorStop(0, '#6e3d63'); sky.addColorStop(0.5, '#b45a3a'); sky.addColorStop(1, '#f2a541');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, FIELD.width, 440);
  // low sun glow on the horizon (no hard disc — the reference has only warm light)
  const sun = ctx.createRadialGradient(940, 360, 8, 940, 360, 300);
  sun.addColorStop(0, 'rgba(255,224,150,0.9)'); sun.addColorStop(0.35, 'rgba(255,180,90,0.4)'); sun.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = sun; ctx.fillRect(640, 60, 600, 380);
  // warm band hugging the horizon
  const band = ctx.createLinearGradient(0, 400, 0, 440);
  band.addColorStop(0, 'rgba(255,190,100,0)'); band.addColorStop(1, 'rgba(255,190,100,0.5)');
  ctx.fillStyle = band; ctx.fillRect(0, 400, FIELD.width, 40);
  // warm drifting clouds
  ctx.fillStyle = 'rgba(255,200,140,0.5)';
  for (let i = 0; i < 3; i++) {
    const cx = 180 + i * 380 + Math.sin(t * 0.2 + i) * 8, cy = 120 + i * 46;
    ctx.beginPath(); ctx.ellipse(cx, cy, 90, 18, 0, 0, 7); ctx.ellipse(cx + 60, cy + 8, 70, 14, 0, 0, 7); ctx.fill();
  }
  // distant autumn tree line: small muted canopies + trunks, behind the fence
  ctx.fillStyle = '#5a3a3a';
  for (let i = 0; i < 12; i++) {
    const x = 40 + i * 108, h = 60 + ((i * 67) % 45);
    ctx.fillRect(x - 5, 440 - h * 0.45, 10, h * 0.45);
    ctx.beginPath(); ctx.arc(x, 440 - h * 0.55, 28 + ((i * 31) % 18), 0, 7); ctx.fill();
  }
  ctx.fillStyle = 'rgba(217,120,40,0.45)';
  for (let i = 0; i < 12; i++) {
    const x = 70 + i * 108;
    ctx.beginPath(); ctx.arc(x, 408 - ((i * 47) % 30), 8 + (i % 3) * 4, 0, 7); ctx.fill();
  }
  // wooden fence
  ctx.fillStyle = '#6e4423'; ctx.fillRect(0, 424, FIELD.width, 9); ctx.fillRect(0, 456, FIELD.width, 9);
  for (let x = 24; x < FIELD.width; x += 112) { ctx.fillStyle = '#7a4a26'; ctx.fillRect(x, 402, 15, 76); }
  // ground: warm dirt, darker toward the viewer
  const g = ctx.createLinearGradient(0, 440, 0, FIELD.height);
  g.addColorStop(0, '#a06a35'); g.addColorStop(0.55, '#8a5a2a'); g.addColorStop(1, '#6e4423');
  ctx.fillStyle = g; ctx.fillRect(0, 440, FIELD.width, FIELD.height - 440);
  // dirt path, perspective
  ctx.fillStyle = '#c98a4b'; ctx.beginPath(); ctx.moveTo(520, 440); ctx.lineTo(760, 440); ctx.lineTo(1000, FIELD.height); ctx.lineTo(280, FIELD.height); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,150,0.25)'; ctx.beginPath(); ctx.moveTo(560, 440); ctx.lineTo(720, 440); ctx.lineTo(880, FIELD.height); ctx.lineTo(400, FIELD.height); ctx.closePath(); ctx.fill();
  // grass tufts at the fence line
  ctx.strokeStyle = '#5a7a2a'; ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const x = 30 + i * 104 + ((i * 37) % 40);
    ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x - 6, 452); ctx.moveTo(x, 470); ctx.lineTo(x, 450); ctx.moveTo(x, 470); ctx.lineTo(x + 6, 452); ctx.stroke();
  }
  // fallen autumn leaves
  const leafCols = ['#d2691e', '#e8a33c', '#c0392b', '#f6b73c'];
  for (let i = 0; i < 26; i++) {
    const x = (i * 97 + 30) % FIELD.width, y = 470 + ((i * 53) % 230);
    ctx.fillStyle = leafCols[i % 4]; ctx.beginPath(); ctx.ellipse(x, y, 7, 4, (i % 5) * 0.5, 0, 7); ctx.fill();
  }
  // vignette
  const v = ctx.createRadialGradient(640, 360, 320, 640, 360, 820);
  v.addColorStop(0, 'rgba(34,17,9,0)'); v.addColorStop(1, 'rgba(34,17,9,0.38)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, FIELD.width, FIELD.height);
}

// ---- Horizontal oven flame JET: the vertical real-fire renderer, rotated so the
// flame shoots LEFT from the oven mouth — same irregular tongues, core and embers,
// so the jet reads as fire, not a flat bar.
export function drawFlameJet(ctx, x, y, len, power, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 2);
  // local +x becomes world -y (up), local -y becomes world -x (left): the flame
  // base sits at the mouth, its 140px width spans the jet's thickness, and its
  // height (150 * power) becomes the jet's length.
  drawFlames(ctx, -70, 0, 140, (len / 150) * power, t);
  ctx.restore();
}

// Hay bale prop (menu diorama + farmyard): golden straw block with twine bands.
export function drawHayBale(ctx, x, y, w = 110, h = 64) {
  ctx.fillStyle = '#e8c25a'; rr(ctx, x - w / 2, y - h / 2, w, h, 10); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#c9962e'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, y - h / 2 + 10 + i * 10); ctx.lineTo(x + w / 2 - 8, y - h / 2 + 8 + i * 10); ctx.stroke(); }
  ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - w / 4, y - h / 2); ctx.lineTo(x - w / 4, y + h / 2); ctx.moveTo(x + w / 4, y - h / 2); ctx.lineTo(x + w / 4, y + h / 2); ctx.stroke();
}

// Pumpkin prop: ribbed orange pumpkin with stem and curl.
export function drawPumpkin(ctx, x, y, r = 42) {
  ctx.fillStyle = '#e86a1e'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.82, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#c94f12'; ctx.lineWidth = 2.5;
  for (const dx of [-r * 0.45, 0, r * 0.45]) { ctx.beginPath(); ctx.ellipse(x + dx, y, r * 0.42, r * 0.78, 0, 0, 7); ctx.stroke(); }
  ctx.fillStyle = '#5a7a2a'; ctx.fillRect(x - 4, y - r * 0.82 - 12, 8, 16); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x - 4, y - r * 0.82 - 12, 8, 16);
  ctx.strokeStyle = '#5a7a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 4, y - r * 0.82 - 8); ctx.quadraticCurveTo(x + 26, y - r - 14, x + 34, y - r - 2); ctx.stroke();
}

export function drawScenery(ctx, level, t, blast) {
  const L = level;
  const sunset = L.n >= 8, barn = L.n === 3, cellar = L.n === 5;
  const farmyard = L.n <= 2;
  if (farmyard) {
    drawFarmyardDusk(ctx, t);
  } else {
    wallpaper(ctx, t, !cellar);
    if (cellar) { ctx.fillStyle = '#5a3a22'; ctx.fillRect(0, 0, FIELD.width, FIELD.groundY); }
    if (barn) { ctx.fillStyle = 'rgba(90,52,26,0.55)'; ctx.fillRect(0, 0, FIELD.width, FIELD.groundY); }
    bunting(ctx, t);
  }
  if (barn) {
    ctx.fillStyle = '#8a4a2a'; for (let i = 0; i < 10; i++) ctx.fillRect(i * 130, 60, 10, FIELD.groundY - 60);
    // crates + barrels fill the barn floor
    ctx.fillStyle = '#a06a35'; ctx.fillRect(470, 560, 80, 80); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(470, 560, 80, 80);
    ctx.fillRect(830, 580, 70, 60); ctx.strokeRect(830, 580, 70, 60);
    ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.ellipse(1010, 600, 34, 42, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.arc(240, 600, 26, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#d8a94e'; ctx.beginPath(); ctx.ellipse(950, 612, 52, 28, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = 'rgba(255,190,80,0.25)'; ctx.beginPath(); ctx.moveTo(300, 80); ctx.lineTo(420, 80); ctx.lineTo(700, FIELD.groundY); ctx.lineTo(420, FIELD.groundY); ctx.closePath(); ctx.fill();
  }
  if (!farmyard) windowPane(ctx, 1060, 180, 150, 170, t, sunset);
  if (L.n === 6) { shelves(ctx, t); }
  if (L.n >= 2) { // pumpkins
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#f07b1d'; ctx.beginPath(); ctx.ellipse(90 + i * 62, 596, 34, 28, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  }
  // hanging brass kettles, low on the wall so they never hide under the HUD
  if (!farmyard) for (let i = 0; i < 2; i++) {
    const x = 960 + i * 130, sway = Math.sin(t + i * 2) * 4;
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 190); ctx.lineTo(x + sway, 226); ctx.stroke();
    ctx.fillStyle = '#c9962e'; ctx.beginPath(); ctx.arc(x + sway, 242, 20, 0, 7); ctx.fill(); ctx.stroke();
  }
  if (L.oven) ovenUnit(ctx, 900, 330, L.temp, blast, t);
  if (!farmyard) floorTiles(ctx);
  // hay bales / tables are drawn by hazards/props in main (positioned per shot)
}
