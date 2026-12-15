const play = document.querySelector('#play');
const sun = document.querySelector('#sun');
const label = document.querySelector('#status');
let active = false, held = false, started, previous, hits, score, round;
function press() {
  held = true;
  if (active) return;
  active = true;
  started = previous = performance.now();
  hits = score = round = 0;
  play.textContent = 'Gedrückt halten';
  requestAnimationFrame(frame);
}
function frame(now) {
  const elapsed = now - started;
  const phase = elapsed % 4000;
  while (round < Math.min(4, Math.floor(elapsed / 4000))) {
    if (hits >= 3000) score++;
    hits = 0;
    round++;
  }
  if (round === 4) {
    active = false;
    label.textContent = score + ' von 4 Punkten';
    play.textContent = 'Noch einmal';
    sun.style.transform = 'scale(.6)';
    return;
  }
  const growing = phase < 2000;
  if (held === growing) hits += Math.min(80, now - previous);
  previous = now;
  const message = 'Runde ' + (round+1) + '/4 · ' + (growing ? 'Halten' : 'Loslassen') + ' · Punkte ' + score;
  if (label.textContent !== message) label.textContent = message;
  sun.style.transform = 'scale(' + (0.9 - 0.3*Math.cos(phase*Math.PI/2000)) + ')';
  sun.style.opacity = held ? '1' : '.75';
  requestAnimationFrame(frame);
}
play.onpointerdown = e => {
  play.setPointerCapture(e.pointerId);
  press();
};
play.onlostpointercapture = window.onblur = () => held = false;
window.onkeydown = e => {
  if (e.code === 'Space' || (e.key === 'Enter' && e.target === play)) {
    e.preventDefault();
    if (!e.repeat) press();
  }
};
window.onkeyup = e => {
  if (e.code === 'Space' || e.key === 'Enter') held = false;
};
