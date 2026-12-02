// Card tilt with a cursor glare (transitions.dev "card tilt"): track the
// pointer on the flat link, tilt the card inside it.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const MAX = 10; // degrees at the card edges

for (const tilt of document.querySelectorAll('.tilt')) {
  const card = tilt.querySelector('.card');
  tilt.addEventListener('pointermove', (e) => {
    if (reduce.matches || e.pointerType !== 'mouse') return;
    const r = tilt.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    tilt.classList.add('is-hover', 'is-tilting');
    card.style.setProperty('--ry', ((px - 0.5) * MAX).toFixed(2) + 'deg');
    card.style.setProperty('--rx', ((0.5 - py) * MAX).toFixed(2) + 'deg');
    card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
  });
  tilt.addEventListener('pointerleave', () => {
    tilt.classList.remove('is-hover', 'is-tilting');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
}
