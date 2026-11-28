// Level 1 live tutorial: non-blocking hints that tick off once performed.
export const TUTORIAL = [
  { id: 'run', text: '[←/→] RUN', key: 'run' },
  { id: 'flutter', text: '[SPACE] FLUTTER OVER FENCE', key: 'flutter' },
  { id: 'slide', text: '[↓] SLIDE', key: 'slide' },
  { id: 'hide', text: '[E] HIDE FROM THATCH', key: 'hide' },
  { id: 'corn', text: '[CLICK] TOSS CORN COB', key: 'corn' },
];
export function drawTutorial(ctx, done, t) {
  let y = 168;
  for (const step of TUTORIAL) {
    const isDone = !!done[step.id];
    ctx.save(); ctx.globalAlpha = isDone ? 0.55 : 1;
    ctx.fillStyle = isDone ? '#d8f0c8' : '#fff8e7';
    ctx.beginPath(); ctx.roundRect(24, y, 300, 30, 9); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#221109'; ctx.stroke();
    ctx.fillStyle = isDone ? '#3f7a3a' : '#221109'; ctx.font = '800 15px "Trebuchet MS", sans-serif'; ctx.textAlign = 'left';
    ctx.fillText((isDone ? '✓ ' : '• ') + step.text, 36, y + 21);
    ctx.restore(); y += 36;
  }
}
