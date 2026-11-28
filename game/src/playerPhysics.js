// Chester physics: run, flutter-jump (double), slide, dash, coyote time + jump buffer.
import { FIELD, PLAYER, clamp } from './config.js';
export function newChester(x) { return { x, y: FIELD.groundY - 40, vy: 0, face: 1, onGround: true, slide: 0, flutter: false, flutters: 0, coyote: 0, buffer: 0, dash: 0, dashCd: 0, hide: false, invuln: 0 }; }
export function stepChester(c, input, dt, stamina) {
  const speed = PLAYER.speed * (input.run ? 1.35 : 1);
  if (input.left) { c.x -= speed * dt; c.face = -1; }
  if (input.right) { c.x += speed * dt; c.face = 1; }
  c.x = clamp(c.x, 40, FIELD.width - 40);
  if (input.jumpPressed) c.buffer = 0.12;
  c.buffer -= dt; c.coyote -= dt; c.dashCd -= dt; c.invuln -= dt;
  if (c.buffer > 0 && (c.onGround || c.coyote > 0)) {
    c.vy = -PLAYER.jumpV; c.onGround = false; c.coyote = 0; c.buffer = 0; c.flutters = 1; c.flutter = true; return 'jump';
  }
  if (input.jumpPressed && !c.onGround && c.flutters < 2) { c.vy = -PLAYER.flutterV; c.flutters++; c.flutter = true; return 'flutter'; }
  if (input.dashPressed && c.dashCd <= 0 && stamina > 20) { c.dash = 0.22; c.dashCd = 1.1; c.vy = Math.min(c.vy, 0); return 'dash'; }
  if (c.dash > 0) { c.dash -= dt; c.x += c.face * PLAYER.dashV * dt; c.x = clamp(c.x, 40, FIELD.width - 40); }
  c.slide = input.down ? Math.max(c.slide, 0.4) : Math.max(0, c.slide - dt);
  c.vy += 1900 * dt; c.y += c.vy * dt;
  const gy = FIELD.groundY - 40;
  if (c.y >= gy) { if (!c.onGround) c.flutters = 0; c.y = gy; c.vy = 0; c.onGround = true; c.coyote = 0.12; c.flutter = false; }
  else c.onGround = false;
  return null;
}
