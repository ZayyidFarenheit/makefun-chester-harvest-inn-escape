// NO GRAVY FOR CHESTER! — Illustrated 8-Level Harvest Inn Escape (Node 22, standard
// library only): the game is this directory's game/ folder, plain static files a desktop
// browser loads offline (game/index.html and its ES modules, no library and no network
// request), and the program hands it in. It copies game/ and screenshots/ from beside
// this file to /output and writes /output/dossier.json, the summary the judge reads,
// with the vendored make.fun library.
//
// The game itself: Chester the turkey escapes Farmer Thatch before dinner at 4:00 PM —
// 8 levels from the Maple Inn Coop to the Sunset Veranda & Maple Woods, dodging 425°F
// oven blasts and carving knives, hiding at tables and hay bales, tossing corn cobs to
// lure Thatch away. 5-state Farmer AI (PATROL / SUSPICIOUS / CHASING / SEARCHING /
// LUNGE!), Buster the Bloodhound, missions, tutorial, 3 modes, 6 unlockable inn perks,
// procedural bluegrass music + 14 comic SFX, all drawn procedurally on HTML5 Canvas.
//
// Before handing in, this entrypoint also reads every screenshot's JPEG header and
// reports its real pixel size and byte size, so a wrong-sized or oversized shot is
// visible in the build log instead of failing silently at the gate. The report only
// warns: the gate itself still decides what counts.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// JPEG dimensions from the SOF0/SOF2 marker, without decoding the image.
function jpegSize(buf: Buffer): { width: number; height: number } | null {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i += 1; continue; }
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) { i += 2; continue; }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

// Pre-flight report: every screenshot's real size, and the game's file count.
const shotDir = join(here, 'screenshots');
if (existsSync(shotDir)) {
  for (const name of readdirSync(shotDir).sort()) {
    const file = join(shotDir, name);
    const bytes = statSync(file).size;
    const size = jpegSize(readFileSync(file));
    const dims = size ? `${size.width}x${size.height}` : 'not a JPEG';
    const ok = size?.width === 1280 && size?.height === 720 && bytes <= 235000;
    console.log(`shot ${name}: ${dims}, ${bytes} bytes${ok ? '' : '  <-- CHECK (want 1280x720, <=235000 B)'}`);
  }
}
let gameFiles = 0, gameBytes = 0;
(function count(dir: string) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory()) count(p);
    else { gameFiles += 1; gameBytes += statSync(p).size; }
  }
})(join(here, 'game'));
console.log(`game/: ${gameFiles} files, ${gameBytes} bytes (caps: 993 files, 48 MiB)`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotDir)) cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB of game
// files, in all, or a path under game/ over 1000 bytes: game/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
