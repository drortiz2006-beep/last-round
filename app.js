/* Last Round — page behavior.
   ETSY_URLS: paste each listing URL here when it goes live; empty string = "coming soon". */

const ETSY_URLS = {
  electrician: '',
  lineman: '',
  nurse: '',
  welder: '',
};

/* ---------- lineup cards ---------- */
const DESCRIPTIONS = {
  electrician: 'For the one who kept the lights on.',
  lineman: 'For the one who climbed in every storm.',
  nurse: 'For the one who never clocked out early.',
  welder: 'For the one who held it all together.',
};

const grid = document.getElementById('coin-grid');
TRADES.forEach(trade => {
  const card = document.createElement('div');
  card.className = 'coin-card';
  card.innerHTML = `
    <div class="coin-slot" data-coin="${trade.id}"></div>
    <h3>${trade.label}</h3>
    <p class="coin-desc">${DESCRIPTIONS[trade.id] || ''}</p>
    <span class="coin-price">$${trade.price} · split by the crew</span>
  `;
  const url = ETSY_URLS[trade.id];
  const btn = document.createElement(url ? 'a' : 'button');
  btn.className = 'btn ' + (url ? 'btn-primary' : 'soon');
  if (url) {
    btn.href = url;
    btn.target = '_blank';
    btn.rel = 'noopener';
    btn.textContent = 'Buy on Etsy';
  } else {
    btn.textContent = 'Coming Soon';
    btn.disabled = true;
  }
  card.appendChild(btn);
  grid.appendChild(card);
  renderCoin(card.querySelector('.coin-slot'), { trade: trade.id, name: 'YOUR NAME HERE', years: 'YEARS OF SERVICE' });
});

/* ---------- hero coin (interactive spin) ---------- */
const heroSlot = document.getElementById('hero-coin-slot');
renderCoin(heroSlot, {
  trade: 'electrician',
  name: 'R. MARTINEZ',
  years: '1994–2026',
});

(function spinnableCoin() {
  const svg = heroSlot.querySelector('svg');
  const IDLE_SPEED = 0.35;          // deg per frame, gentle idle spin
  let angle = 0;
  let velocity = IDLE_SPEED;
  let dragging = false;
  let lastX = 0;

  heroSlot.classList.add('spinnable');

  function applyTransform() {
    // flip the face past 90° so the "back" isn't mirror-image text
    const rad = angle * Math.PI / 180;
    const showingBack = Math.cos(rad) < 0;
    svg.style.transform = `rotateY(${angle}deg)` + (showingBack ? ' scaleX(-1)' : '');
  }

  function frame() {
    if (!dragging) {
      // decay flick velocity back toward the idle spin
      velocity += (Math.sign(velocity || 1) * IDLE_SPEED - velocity) * 0.02;
      angle += velocity;
      applyTransform();
    }
    requestAnimationFrame(frame);
  }

  heroSlot.addEventListener('pointerdown', e => {
    dragging = true;
    lastX = e.clientX;
    heroSlot.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  heroSlot.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    angle += dx * 0.6;
    velocity = dx * 0.6;
    applyTransform();
  });
  ['pointerup', 'pointercancel'].forEach(ev =>
    heroSlot.addEventListener(ev, () => {
      dragging = false;
      // cap flick speed so it never becomes a blur
      velocity = Math.max(-14, Math.min(14, velocity));
      if (Math.abs(velocity) < IDLE_SPEED) velocity = IDLE_SPEED;
    }));

  requestAnimationFrame(frame);
})();

/* ---------- engraving preview ---------- */
const previewSlot = document.getElementById('preview-coin-slot');
const tradeSelect = document.getElementById('preview-trade');
const nameInput = document.getElementById('preview-name');
const startInput = document.getElementById('preview-start');
const endInput = document.getElementById('preview-end');
const summary = document.getElementById('preview-summary');

TRADES.forEach(t => {
  const opt = document.createElement('option');
  opt.value = t.id;
  opt.textContent = t.label;
  tradeSelect.appendChild(opt);
});

function updatePreview() {
  const name = nameInput.value.trim() || 'YOUR NAME HERE';
  const start = startInput.value.trim();
  const end = endInput.value.trim();
  const years = (start && end) ? `${start}–${end}` : 'YEARS OF SERVICE';
  renderCoin(previewSlot, { trade: tradeSelect.value, name, years });

  if (start && end && +end > +start) {
    const span = +end - +start;
    summary.textContent = `${span} years on the job. That deserves a coin.`;
  } else {
    summary.textContent = '';
  }
}

[tradeSelect, nameInput, startInput, endInput].forEach(el =>
  el.addEventListener('input', updatePreview));
document.getElementById('preview-form').addEventListener('submit', e => e.preventDefault());
updatePreview();

/* ---------- price split ---------- */
const range = document.getElementById('split-range');
const countEl = document.getElementById('split-count');
const eachEl = document.getElementById('split-each');
const COIN_PRICE = 99.99;

function updateSplit() {
  const n = +range.value;
  countEl.textContent = `${n} people`;
  eachEl.textContent = '$' + (COIN_PRICE / n).toFixed(2);
}
range.addEventListener('input', updateSplit);
updateSplit();
