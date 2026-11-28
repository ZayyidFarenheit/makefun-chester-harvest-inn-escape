// NO GRAVY FOR CHESTER! — boot, loop, input, world update, render, screenshot staging.
// ?shot=menu|play|barn|end stages that exact scene and sets window.__shotReady.
import { FIELD, STEP, clockText } from './config.js';
import { LEVELS, TRACK } from './levelsData.js';
import { drawScenery, drawFlames } from './innScenery.js';
import { drawExitDoor, drawHideTable, drawOvenBlastBanner } from './innHazards.js';
import { drawChester } from './chesterTurkey.js';
import { drawHector, updateHector, AI_STATES } from './hectorFarmerAI.js';
import { drawPretzel } from './pretzelDog.js';
import { spawnKnifeDrop, spawnKnifeSlide, updateKnives, drawKnife } from './innHazards.js';
import { newChester, stepChester } from './playerPhysics.js';
import { noiseValue, noiseLabel, nearHideSpot } from './stealthNoise.js';
import { newMissions, checkMission, missionsDone } from './missionsTracker.js';
import { TUTORIAL, drawTutorial } from './tutorialGuide.js';
import { newCombo, closeShave, stepCombo } from './comboSlowMo.js';
import { newParticles, burst, stepParticles, drawParticles, callout } from './particlesComic.js';
import { drawHUD } from './hudStorybook.js';
import { drawMenu, drawHowTo, drawPause, drawClear, drawCaught, drawEscaped } from './menusScreens.js';
import { loadBest, saveBest, loadPerks, unlockPerk } from './innPerksSave.js';
import { createAudio } from './audioSynth.js';
import { bubble, exclaimStar } from './drawPrimitives.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const audio = createAudio();

function newState(levelN, mode) {
  const L = LEVELS[levelN - 1];
  return {
    screen: 'menu', mode: mode || 'story', level: L, levelN,
    score: 0, coins: 0, lives: mode === 'stealth' ? 1 : 4, maxLives: 4,
    corn: 3, stamina: 100, noise: 0.2, dist: L.dist, clockMin: 3 * 60 + 51,
    trackIdx: L.n <= 2 ? 0 : L.n === 3 ? 1 : L.n <= 5 ? 2 : L.n <= 7 ? 3 : 4,
    planDone: 2, missions: newMissions(L), tutorialDone: {},
    chester: newChester(120), hector: { x: 180, y: 585, dir: 1, state: 'PATROL', t: 0, windup: 0, speed: L.hector, dist: 400, missed: false },
    pretzel: { x: 300, y: 622, dir: 1, bark: 0 },
    knives: [], corns: [], spots: [{ x: 300, y: 600, label: 'PECAN' }, { x: 700, y: 600, label: 'HAY' }],
    blast: 0, blastT: 4, knifeT: 2, cartT: 5, time: 0, clearT: 0, caughtCount: 0,
    combo: newCombo(), particles: newParticles(), best: loadBest(), ui: {}, slowmo: 0,
    hideSpot: null, flash: '', flashT: 0, audio,
  };
}
let s = newState(1, 'story');
window.__game = { get state() { return s; }, start: startGame, restart: restartLevel };
let keys = {}, mouse = { x: 0, y: 0, clicked: false };
let pressed = {};

function announce(m) { if (statusEl) statusEl.textContent = m; }
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr); canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + 'px'; canvas.style.height = window.innerHeight + 'px';
}
window.addEventListener('resize', resize); resize();

window.addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (!keys[e.code]) pressed[e.code] = true;
  keys[e.code] = true; audio.unlock();
  if (e.code === 'KeyM') { const m = audio.toggleMute(); s.flash = m ? 'SOUND OFF' : 'SOUND ON'; s.flashT = 1; }
  if (e.code === 'KeyR' && (s.screen === 'play' || s.screen === 'caught' || s.screen === 'escaped' || s.screen === 'pause')) restartLevel();
  if ((e.code === 'KeyP' || e.code === 'Escape')) {
    if (s.screen === 'play') { s.screen = 'pause'; announce('Paused.'); }
    else if (s.screen === 'pause') { s.screen = 'play'; }
  }
  if (e.code === 'Space' && s.screen === 'clear') { advanceLevel(); }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width * FIELD.width; mouse.y = (e.clientY - r.top) / r.height * FIELD.height; });
canvas.addEventListener('pointerdown', e => {
  audio.unlock(); mouse.clicked = true;
  const r = canvas.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width * FIELD.width; mouse.y = (e.clientY - r.top) / r.height * FIELD.height;
  handleClick(mouse.x, mouse.y);
});

function startGame(levelN, mode) {
  s = newState(levelN || 1, mode || s.mode);
  s.screen = 'play'; announce('Playing. Escape before dinner at 4:00!');
  audio.sfx('gobble');
}
function restartLevel() { const n = s.levelN, m = s.mode; s = newState(n, m); s.screen = 'play'; }
function advanceLevel() {
  if (s.levelN >= 8) { s.screen = 'escaped'; audio.sfx('win'); unlockPerk('gold'); return; }
  const kept = { score: s.score + 1000, lives: s.lives, corn: s.corn, best: s.best, mode: s.mode, caughtCount: s.caughtCount, close: s.combo.closeShaves };
  s = newState(s.levelN + 1, kept.mode);
  s.score = kept.score; s.lives = kept.lives; s.corn = kept.corn; s.caughtCount = kept.caughtCount; s.combo.closeShaves = kept.close;
  s.screen = 'play'; audio.sfx('clear');
}
function handleClick(x, y) {
  const hit = b => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  if (s.screen === 'menu' && s.ui) {
    if (hit(s.ui.start)) return startGame(s.levelN, s.mode);
    if (hit(s.ui.howto)) return (s.screen = 'howto');
    if (hit(s.ui.mute)) { audio.toggleMute(); return; }
    if (hit(s.ui.modeStory)) return (s.mode = 'story');
    if (hit(s.ui.modeEndless)) return (s.mode = 'endless');
    if (hit(s.ui.modeStealth)) return (s.mode = 'stealth');
    if (s.ui.levels) s.ui.levels.forEach((b, i) => { if (hit(b)) s.levelN = i + 1, s.level = LEVELS[i]; });
    return;
  }
  if (s.screen === 'howto' && hit(s.ui.back)) return (s.screen = 'menu');
  if (s.screen === 'pause' && s.ui) {
    if (hit(s.ui.resume)) return (s.screen = 'play');
    if (hit(s.ui.restart)) return restartLevel();
    if (hit(s.ui.howto)) return (s.screen = 'howto');
    if (hit(s.ui.mute)) return audio.toggleMute();
    if (hit(s.ui.menu)) return (s.screen = 'menu');
  }
  if ((s.screen === 'caught' || s.screen === 'escaped') && s.ui) {
    if (hit(s.ui.again)) return startGame(1, s.mode);
    if (hit(s.ui.menu)) return (s.screen = 'menu');
  }
  if (s.screen === 'play') throwCorn(x, y);
}
function throwCorn(x, y) {
  if (s.corn <= 0) return;
  s.corn--; s.tutorialDone.corn = true; audio.sfx('corn');
  s.corns.push({ x: s.chester.x, y: s.chester.y - 30, tx: x, ty: y, t: 0 });
}
function hurt(reason) {
  if (s.chester.invuln > 0 || s.chester.hide) return;
  s.lives--; s.chester.invuln = 1.6; s.caughtCount++; audio.sfx('caught');
  burst(s.particles, s.chester.x, s.chester.y - 30, 'feather', 16);
  if (s.lives <= 0) { s.screen = 'caught'; if (s.score > s.best) { s.best = s.score; saveBest(s.best); } announce('Caught! Score ' + s.score); }
  else { s.chester.x = 120; s.chester.y = FIELD.groundY - 40; s.hector.x = 180; s.hector.state = 'PATROL'; }
}

function update(dt) {
  s.time += dt;
  const c = s.chester;
  const input = {
    left: keys.ArrowLeft || keys.KeyA, right: keys.ArrowRight || keys.KeyD,
    down: keys.ArrowDown || keys.KeyS,
    jumpPressed: !!pressed.Space || !!pressed.ArrowUp || !!pressed.KeyW,
    dashPressed: !!pressed.ShiftLeft || !!pressed.ShiftRight,
  };
  if (input.left || input.right) s.tutorialDone.run = true;
  if (input.down) s.tutorialDone.slide = true;
  // hide
  s.hideSpot = nearHideSpot(c, s.spots);
  if (pressed.KeyE && s.hideSpot) { c.hide = !c.hide; if (c.hide) s.tutorialDone.hide = true; }
  if (c.hide) { c.x = s.hideSpot.x; }
  else {
    const ev = stepChester(c, input, dt, s.stamina);
    if (ev === 'jump' || ev === 'flutter') { s.tutorialDone.flutter = true; audio.sfx('flutter'); burst(s.particles, c.x, c.y + 20, 'feather', 4); }
    if (ev === 'dash') { audio.sfx('dash'); s.stamina -= 22; }
  }
  if (input.down && c.onGround) s.stamina = Math.max(0, s.stamina - 4 * dt);
  else s.stamina = Math.min(100, s.stamina + 9 * dt);
  s.noise = noiseValue(!!(input.left || input.right), !!input.down, !!c.hide, c.dash > 0);
  // missions
  if (c.x > 500) checkMission(s.missions, 0);
  if (c.flutter) checkMission(s.missions, 1);
  if (c.hide) checkMission(s.missions, 2);
  if (s.corn < 3) checkMission(s.missions, 3);
  // hector
  const prevState = s.hector.state;
  updateHector(s.hector, c, s.noise, dt, s.level);
  if (s.hector.state !== prevState) {
    if (s.hector.state === 'LUNGE!') { audio.sfx('shout'); s.slowmo = 0.35; }
    if (s.hector.state === 'CHASING') audio.setChasing(true);
    if (s.hector.state === 'PATROL') audio.setChasing(false);
  }
  if (s.hector.state === 'LUNGE!' && (input.jumpPressed || input.down || input.dashPressed)) {
    s.score = closeShave(s.combo, s.score); s.flash = 'CLOSE SHAVE! +600'; s.flashT = 1.2; audio.sfx('shave');
    burst(s.particles, c.x, c.y - 40, 'leaf', 14); s.hector.state = 'SEARCHING'; s.hector.t = 0;
  }
  if (s.hector.missed) { s.hector.missed = false; }
  // pretzel follows hector
  s.pretzel.dir = Math.sign(s.hector.x - s.pretzel.x) || 1;
  s.pretzel.x += Math.sign(s.hector.x - s.pretzel.x) * 190 * dt;
  s.pretzel.bark = s.hector.state === 'CHASING' || s.hector.state === 'SEARCHING' ? 1 : Math.max(0, s.pretzel.bark - dt);
  if (s.pretzel.bark) audio.sfx('yip');
  // oven blast cycle
  if (s.level.oven) {
    s.blastT -= dt;
    if (s.blastT <= 0 && s.blast <= 0) { s.blast = 1; audio.sfx('oven'); s.blastT = 5 + Math.random() * 2; }
    if (s.blast > 0) {
      s.blast -= dt * 0.7;
      if (c.x > 860 && c.y > FIELD.groundY - 120 && !c.hide) hurt('oven');
    }
  }
  // knives
  s.knifeT -= dt;
  if (s.knifeT <= 0 && s.level.knives > 0) {
    if (Math.random() < 0.6) spawnKnifeDrop(s.knives, 300 + Math.random() * 700, s.level);
    else spawnKnifeSlide(s.knives, FIELD.groundY - 60, Math.random() < 0.5 ? 1 : -1);
    s.knifeT = 2.2 / s.level.speed; audio.sfx('knife');
  }
  s.knives = updateKnives(s.knives, dt);
  for (const k of s.knives) {
    if (k.telegraph > 0) continue;
    const kx = k.kind === 'drop' ? k.x : k.x + 20, ky = k.kind === 'drop' ? k.y : k.y;
    if (Math.abs(kx - c.x) < 46 && Math.abs(ky - (c.y - 10)) < 60 && c.invuln <= 0) {
      // near miss vs hit: sliding low knife can be jumped, drop knife hit only if overlapping centre
      if (Math.abs(kx - c.x) < 26) hurt('knife');
      else if (!k.shaved) { k.shaved = true; s.score = closeShave(s.combo, s.score); s.flash = 'CLOSE SHAVE! +600'; s.flashT = 1.2; audio.sfx('shave'); }
    }
  }
  // corn projectiles lure hector
  for (const co of s.corns) {
    co.t += dt * 2; co.x += (co.tx - co.x) * dt * 4; co.y += (co.ty - co.y) * dt * 4;
    if (Math.abs(co.x - s.hector.x) < 60) { s.hector.state = 'SEARCHING'; s.hector.t = 0; s.hector.x += (co.tx > s.hector.x ? 60 : -60); }
  }
  s.corns = s.corns.filter(co => co.t < 1.2);
  // hector catch
  if (!c.hide && Math.abs(s.hector.x - c.x) < 48 && Math.abs(s.hector.y - c.y) < 90 && s.hector.state !== 'LUNGE!') hurt('caught');
  // distance / score / clock
  s.dist = Math.max(0, s.level.dist - (c.x - 120) / 6);
  s.score += dt * 12 * (s.mode === 'stealth' ? 2 : 1);
  s.clockMin += dt * 0.12;
  if (s.clockMin >= 240 && s.screen === 'play') { s.screen = 'caught'; }
  // exit
  if (c.x > 1090) { s.score += 1000; s.screen = 'clear'; s.clearT = 0; audio.sfx('clear'); burst(s.particles, 1180, 560, 'confetti', 30); if (s.levelN === 1) unlockPerk('feather'); if (s.levelN === 3) unlockPerk('stamina'); if (s.levelN === 5) unlockPerk('dash'); }
  stepCombo(s.combo, dt);
  stepParticles(s.particles, dt, s.time);
  s.flashT -= dt;
  pressed = {};
}

function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sx = canvas.width / FIELD.width, sy = canvas.height / FIELD.height, sc = Math.min(sx, sy);
  const ox = (canvas.width - FIELD.width * sc) / 2, oy = (canvas.height - FIELD.height * sc) / 2;
  ctx.translate(ox, oy); ctx.scale(sc, sc);
  ctx.clearRect(-ox, -oy, FIELD.width + ox * 2, FIELD.height + oy * 2);
  if (s.screen === 'menu') { drawMenu(ctx, s, t); return; }
  if (s.screen === 'howto') { drawMenu(ctx, s, t); drawHowTo(ctx, s); return; }
  if (s.screen === 'escaped') { drawEscaped(ctx, s); return; }
  if (s.screen === 'caught') { drawCaught(ctx, s); return; }
  // play / pause / clear share the world
  const blastPower = s.blast > 0 ? Math.min(1, s.blast * 1.4) : 0;
  drawScenery(ctx, s.level, t, blastPower);
  // hide spots
  drawHideTable(ctx, 300, 560, 'PECAN');
  ctx.fillStyle = '#d8a94e'; ctx.beginPath(); ctx.ellipse(700, 610, 52, 30, 0, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#221109'; ctx.stroke();
  // oven fire: a small pilot flame is ALWAYS burning at the oven mouth in kitchen
  // levels; an oven blast makes it huge. Fire is never absent.
  if (s.level.oven) drawFlames(ctx, 760, 640, 420, Math.max(0.32, blastPower), t);
  if (blastPower > 0) drawOvenBlastBanner(ctx, t);
  // exit door (right, glowing) — drawn after the flames so EXIT stays readable
  drawExitDoor(ctx, 1165, 640, t);
  // knives
  for (const k of s.knives) drawKnife(ctx, k, t);
  // corn projectiles
  for (const co of s.corns) { ctx.fillStyle = '#f6b73c'; ctx.beginPath(); ctx.ellipse(co.x, co.y, 10, 14, 0.5, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#221109'; ctx.stroke(); }
  // pretzel, hector, chester
  drawPretzel(ctx, s.pretzel, t);
  drawHector(ctx, s.hector, t);
  if (s.hector.state === 'CHASING' || s.hector.state === 'LUNGE!') {
    // reference bubble, exactly as the top-1: "C'mere, gobbler!"
    bubble(ctx, 24, s.hector.y - 170, 190, 40, '"C\'mere, gobbler!"', s.hector.x + 10, s.hector.y - 128);
  }
  if (s.hector.state === 'SEARCHING') {
    ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#ffd94d';
    ctx.beginPath(); ctx.moveTo(s.hector.x, s.hector.y - 60); ctx.lineTo(s.hector.x + (s.hector.dir || 1) * 260, s.hector.y - 130); ctx.lineTo(s.hector.x + (s.hector.dir || 1) * 260, s.hector.y + 10); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  if (!s.chester.hide) drawChester(ctx, s.chester, t);
  else {
    // crouched behind the hay bale, still visible — a stealth pose, not a disappearance
    ctx.save(); ctx.translate(s.hideSpot ? s.hideSpot.x - 30 : s.chester.x, FIELD.groundY - 18); ctx.scale(0.8, 0.75);
    drawChester(ctx, { x: 0, y: 0, face: 1, flutter: false, onGround: true }, t); ctx.restore();
    ctx.fillStyle = '#221109'; ctx.font = '900 16px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('HIDING [E] · NOISE: QUIET', s.hideSpot ? s.hideSpot.x : s.chester.x, 520);
  }
  if (s.hideSpot && !s.chester.hide) { ctx.fillStyle = '#221109'; ctx.font = '900 16px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('HIDE [E]', s.hideSpot.x, 500); }
  drawParticles(ctx, s.particles, t);
  if (s.flashT > 0) callout(ctx, s.flash, 640, 330, '#3f7a3a', 36);
  if (s.levelN === 1 && s.screen === 'play') drawTutorial(ctx, s.tutorialDone, t);
  drawHUD(ctx, s, t);
  if (s.screen === 'pause') drawPause(ctx, s);
  if (s.screen === 'clear') drawClear(ctx, s);
}

// ---- screenshot staging: exact compositions, real game code, deterministic ----
function stageShot(name) {
  if (name === 'menu' || name === 'start') { s = newState(7, 'story'); s.screen = 'menu'; return 'menu'; }
  if (name === 'barn') {
    s = newState(3, 'story'); s.screen = 'play';
    s.score = 4860; s.coins = 1; s.lives = 3; s.corn = 2; s.stamina = 82; s.noise = 0.05; s.dist = 96; s.clockMin = 3 * 60 + 48;
    s.chester = { ...newChester(700), hide: true, x: 700, y: FIELD.groundY - 40 };
    s.hideSpot = { x: 700, y: 600, label: 'HAY' };
    s.hector = { x: 420, y: 585, dir: 1, state: 'SEARCHING', t: 1.1, windup: 0, speed: 180, dist: 280, missed: false };
    s.pretzel = { x: 520, y: 622, dir: 1, bark: 1 };
    s.missions[0].done = true; s.missions[1].done = true;
    return 'play';
  }
  if (name === 'end') {
    s = newState(8, 'story'); s.screen = 'escaped'; s.score = 24860; s.combo.closeShaves = 5; s.clockMin = 3 * 60 + 57; s.caughtCount = 1;
    return 'escaped';
  }
  // play = cover: Level 7 Grand Inn Kitchen, exactly the top-1 composition
  s = newState(7, 'story'); s.screen = 'play';
  s.score = 12480; s.coins = 0; s.lives = 3; s.corn = 3; s.stamina = 68; s.noise = 0.2; s.dist = 20; s.clockMin = 3 * 60 + 51;
  s.combo.closeShaves = 2; s.planDone = 2;
  s.chester = { ...newChester(560), x: 560, y: 470, vy: -120, onGround: false, flutter: true, flutters: 1, face: 1 };
  s.hector = { x: 180, y: 585, dir: 1, state: 'LUNGE!', t: 0, windup: 0.2, speed: 245, dist: 380, missed: false };
  s.pretzel = { x: 330, y: 622, dir: 1, bark: 1 };
  s.blast = 1; s.blastT = 3;
  s.knives = [
    { kind: 'drop', x: 720, y: 340, vy: 120, telegraph: 0, w: 26, h: 110, done: false },
    { kind: 'drop', x: 790, y: 300, vy: 60, telegraph: 0.4, w: 26, h: 110, done: false },
    { kind: 'slide', x: 760, y: FIELD.groundY - 60, vx: -420, w: 110, h: 26, done: false },
  ];
  s.missions[0].done = true; s.missions[1].done = true;
  burst(s.particles, 1010, 560, 'ember', 26);
  burst(s.particles, 1010, 600, 'leaf', 10);
  burst(s.particles, 560, 430, 'feather', 8);
  return 'play';
}

if (shot) {
  const scr = stageShot(shot);
  let painted = 0;
  (function paint() {
    render(1.2);
    painted++;
    if (painted < 3) requestAnimationFrame(paint);
    else window.__shotReady = true;
  })();
} else {
  let last = performance.now(), acc = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (s.screen === 'play') {
      const slow = s.slowmo > 0 ? 0.35 : 1;
      acc += dt * slow;
      while (acc >= STEP) { update(STEP); acc -= STEP; if (s.screen !== 'play') { acc = 0; break; } }
    } else if (s.screen === 'clear') {
      s.clearT += dt; if (s.clearT > 1.5) advanceLevel();
      stepParticles(s.particles, dt, s.time);
    } else {
      s.time += dt; stepParticles(s.particles, dt, s.time);
    }
    pressed = {};
    render(now / 1000);
  }
  announce('No Gravy For Chester. Press Space or click Start Escape.');
  requestAnimationFrame(frame);
}
