// Noise meter + hiding. Running is LOUD, sliding/hiding is QUIET.
export function noiseValue(running, sliding, hiding, dashing) {
  if (hiding) return 0.05;
  if (sliding) return 0.25;
  if (dashing) return 0.95;
  return running ? 0.75 : 0.2;
}
export function noiseLabel(v) { return v < 0.3 ? 'QUIET' : v < 0.65 ? 'SOFT' : 'LOUD'; }
export function nearHideSpot(c, spots) {
  let best = null, bd = 1e9;
  for (const s of spots) { const d = Math.abs(c.x - s.x); if (d < bd) { bd = d; best = s; } }
  return bd < 90 ? best : null;
}
