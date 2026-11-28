// Close shaves, feather-rush combo and lunge slow-mo.
export function newCombo() { return { closeShaves: 0, combo: 0, comboT: 0, slowmo: 0, rush: 0 }; }
export function closeShave(combo, score) {
  combo.closeShaves++; combo.combo++; combo.comboT = 4; combo.rush = Math.min(8, combo.rush + 1);
  return score + 600;
}
export function stepCombo(combo, dt) {
  combo.comboT -= dt; if (combo.comboT <= 0) combo.combo = 0;
  combo.slowmo = Math.max(0, combo.slowmo - dt);
}
export function dodgeWindowText(windup) { return 'DODGE THE LUNGE!  ' + Math.max(0, windup).toFixed(1) + ' s'; }
