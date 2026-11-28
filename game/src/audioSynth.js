// Procedural WebAudio: bluegrass banjo+fiddle pluck loop + 14 comic SFX. No files.
export function createAudio() {
  let ctx = null, master = null, muted = false, musicTimer = null, step = 0;
  const MELODY = [72, 76, 79, 76, 74, 76, 79, 84, 79, 76, 74, 71, 74, 76, 72, 0];
  function ensure() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.32; master.connect(ctx.destination);
    } catch {}
  }
  function tone(freq, dur, type = 'triangle', vol = 0.5, when = 0, slide = 0) {
    if (!ctx || muted) return;
    const t0 = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(dur, vol = 0.4, when = 0, freq = 1200) {
    if (!ctx || muted) return;
    const t0 = ctx.currentTime + when, len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master); src.start(t0);
  }
  const SFX = {
    gobble() { tone(300, 0.12, 'square', 0.35); tone(240, 0.14, 'square', 0.35, 0.1); tone(330, 0.16, 'square', 0.35, 0.2); },
    flutter() { noise(0.18, 0.25, 0, 2400); },
    slide() { noise(0.25, 0.3, 0, 700); },
    dash() { noise(0.2, 0.35, 0, 1800); },
    knife() { tone(1800, 0.25, 'sawtooth', 0.2, 0, -1400); noise(0.12, 0.3, 0, 4000); },
    oven() { noise(0.7, 0.5, 0, 500); tone(90, 0.6, 'sawtooth', 0.3, 0, 60); },
    corn() { tone(900, 0.08, 'square', 0.3); tone(1200, 0.08, 'square', 0.3, 0.07); },
    shave() { tone(1320, 0.12, 'sine', 0.4); tone(1760, 0.2, 'sine', 0.4, 0.1); },
    shout() { tone(220, 0.3, 'sawtooth', 0.3, 0, -80); tone(180, 0.3, 'sawtooth', 0.3, 0.15, -60); },
    yip() { tone(900, 0.07, 'square', 0.3); tone(1100, 0.07, 'square', 0.3, 0.08); },
    clear() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.4, i * 0.12)); },
    caught() { [400, 380, 350, 300, 220].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.3, i * 0.16)); },
    win() { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, 0.35, 'triangle', 0.4, i * 0.13)); },
    click() { tone(700, 0.06, 'square', 0.25); },
  };
  function startMusic(chasing) {
    ensure(); if (!ctx || musicTimer) return;
    musicTimer = setInterval(() => {
      if (muted || !ctx) return;
      const n = MELODY[step % MELODY.length]; step++;
      if (n) tone(440 * Math.pow(2, (n - 69) / 12), 0.22, 'triangle', 0.32);
      if (step % 4 === 0) tone(110, 0.18, 'sine', 0.3);
      if (step % 2 === 0) noise(0.05, 0.12, 0, 3000);
    }, chasing ? 150 : 210);
  }
  return {
    unlock() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); startMusic(false); },
    sfx(name) { ensure(); if (SFX[name]) SFX[name](); },
    setChasing(v) { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } startMusic(v); },
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
  };
}
