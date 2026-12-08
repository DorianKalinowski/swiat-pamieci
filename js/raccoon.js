import { h, rand, sleep } from './dom.js';
import { sfx } from './sound.js';

const RACCOON_SVG = `
<svg class="raccoon" viewBox="0 0 200 230" data-mood="happy" aria-hidden="true">
  <defs>
    <radialGradient id="raccoon-shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000" stop-opacity=".3"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="raccoon-fur" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#a5b1c2"/>
      <stop offset="55%" stop-color="#8d99ae"/>
      <stop offset="100%" stop-color="#6c757d"/>
    </linearGradient>
    <radialGradient id="raccoon-cream" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </radialGradient>
    <linearGradient id="raccoon-hat" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <radialGradient id="raccoon-blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff5e86" stop-opacity=".68"/>
      <stop offset="100%" stop-color="#ff5e86" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="100" cy="222" rx="58" ry="7" fill="url(#raccoon-shadow)"/>
  <g class="all">
    <!-- Pręgowany ogon szopa -->
    <g class="tail">
      <path d="M140 190 C 205 200, 215 125, 175 100" stroke="#8d99ae" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path d="M152 188 l2 -12" stroke="#2b2d42" stroke-width="7" stroke-linecap="round"/>
      <path d="M174 172 l-6 -12" stroke="#2b2d42" stroke-width="7" stroke-linecap="round"/>
      <path d="M188 145 l-12 -6" stroke="#2b2d42" stroke-width="7" stroke-linecap="round"/>
      <path d="M182 120 l-10 6" stroke="#2b2d42" stroke-width="7" stroke-linecap="round"/>
      <path d="M175 100 C 170 94, 166 92, 162 90" stroke="#2b2d42" stroke-width="24" fill="none" stroke-linecap="round"/>
    </g>
    <!-- Ciało szopa -->
    <g class="body">
      <ellipse cx="100" cy="170" rx="54" ry="48" fill="url(#raccoon-fur)"/>
      <ellipse cx="100" cy="180" rx="30" ry="34" fill="url(#raccoon-cream)"/>
    </g>
    <!-- Łapki w ciemnych rękawiczkach -->
    <path class="arm arm-l" d="M62 152 q-14 22 -6 44" stroke="url(#raccoon-fur)" stroke-width="17" stroke-linecap="round" fill="none"/>
    <path class="arm arm-r" d="M138 152 q14 22 6 44" stroke="url(#raccoon-fur)" stroke-width="17" stroke-linecap="round" fill="none"/>
    <ellipse cx="78" cy="214" rx="17" ry="9" fill="#2b2d42"/>
    <ellipse cx="122" cy="214" rx="17" ry="9" fill="#2b2d42"/>
    <!-- Czerwona muszka magika -->
    <g class="bowtie">
      <path d="M92 138 L82 129 L82 147 Z" fill="#f43f5e"/>
      <path d="M108 138 L118 129 L118 147 Z" fill="#f43f5e"/>
      <circle cx="100" cy="138" r="4.8" fill="#be123c"/>
      <circle cx="99" cy="136.5" r="1.4" fill="#fff" opacity=".6"/>
    </g>
    <!-- Głowa szopa -->
    <g class="head">
      <g class="ear ear-l">
        <circle cx="50" cy="56" r="20" fill="#2b2d42"/>
        <circle cx="50" cy="56" r="14" fill="#edf2f4"/>
      </g>
      <g class="ear ear-r">
        <circle cx="150" cy="56" r="20" fill="#2b2d42"/>
        <circle cx="150" cy="56" r="14" fill="#edf2f4"/>
      </g>
      <ellipse cx="100" cy="92" rx="62" ry="50" fill="url(#raccoon-fur)"/>
      <!-- Cylinder magika z gwiazdką -->
      <g class="raccoon-hat" transform="translate(100 40) rotate(8)">
        <path d="M-16 2 L-13 -22 L13 -22 L16 2 Z" fill="url(#raccoon-hat)" stroke="#475569" stroke-width="1"/>
        <rect x="-14" y="-5" width="28" height="5" fill="#e11d48"/>
        <ellipse cx="0" cy="2" rx="25" ry="5" fill="#0f172a" stroke="#475569" stroke-width="1"/>
        <path d="M0 -17 l1.6 3.4 3.7.5 -2.7 2.6 .6 3.7 -3.2-1.7 -3.2 1.7 .6-3.7 -2.7-2.6 3.7-.5z" fill="#fbbf24"/>
      </g>
      <!-- Puszyste policzki -->
      <path d="M44 92 l-12 10 l12 4 l-8 10 l16 -2" fill="url(#raccoon-fur)"/>
      <path d="M156 92 l12 10 l-12 4 l8 10 l-16 -2" fill="url(#raccoon-fur)"/>
      <!-- Czarna maska rabusia / magika wokół oczu -->
      <path d="M52 92 C 52 74, 94 76, 100 88 C 106 76, 148 74, 148 92 C 148 108, 106 104, 100 102 C 94 104, 52 108, 52 92 Z" fill="#2b2d42"/>
      <path d="M98 44 v18" stroke="#edf2f4" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Biały pyszczek -->
      <ellipse cx="100" cy="112" rx="26" ry="18" fill="url(#raccoon-cream)"/>
      <!-- Rumieńce -->
      <circle cx="60" cy="108" r="10" fill="url(#raccoon-blush)"/>
      <circle cx="140" cy="108" r="10" fill="url(#raccoon-blush)"/>
      <!-- Oczy w bezpiecznych slotach -->
      <g class="eyes">
        <g class="eye-slot" transform="translate(76 90)"><g class="eye"><ellipse rx="11.5" ry="14.5" fill="#1e2022"/><ellipse rx="9.5" ry="12" fill="none" stroke="#818cf8" stroke-width="1.3" opacity=".6"/><g class="pupil"><circle cx="3" cy="-5" r="4.8" fill="#fff"/><circle cx="-3" cy="4" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="1" r="1.3" fill="#fff" opacity=".95"/></g></g></g>
        <g class="eye-slot" transform="translate(124 90)"><g class="eye"><ellipse rx="11.5" ry="14.5" fill="#1e2022"/><ellipse rx="9.5" ry="12" fill="none" stroke="#818cf8" stroke-width="1.3" opacity=".6"/><g class="pupil"><circle cx="3" cy="-5" r="4.8" fill="#fff"/><circle cx="-3" cy="4" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="1" r="1.3" fill="#fff" opacity=".95"/></g></g></g>
      </g>
      <g class="eyes-closed" fill="none" stroke="#edf2f4" stroke-width="5" stroke-linecap="round">
        <path d="M66 94 Q76 82 86 94"/>
        <path d="M114 94 Q124 82 134 94"/>
      </g>
      <!-- Nosek i uśmieszek -->
      <path d="M94 104 h12 l-6 7 z" fill="#1e2022"/>
      <circle cx="97" cy="105.5" r="1.1" fill="#fff" opacity=".65"/>
      <path class="mouth m-smile" d="M100 112 q-8 8 -16 2 M100 112 q8 8 16 2" stroke="#2b2d42" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="mouth m-open" d="M88 114 q12 20 24 0 z" fill="#1e2022"/>
      <path class="mouth m-sad" d="M88 122 q12 -12 24 0" stroke="#2b2d42" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="tear" d="M58 108 q-5 9 0 12 q5 -3 0 -12z" fill="#7fd6ff"/>
    </g>
  </g>
</svg>`;

const POKE = [
  'Szast-prast! Jestem Szop Magik 🦝 Talia 52 kart nie ma przede mną tajemnic!',
  'System PAO: Osoba, Akcja, Obiekt. Trzy karty to jedna niezapomniana scena! 🃏',
  'Mój pręgowany ogon faluje z ekscytacji! Gotowy na karcianą sztuczkę? ✨',
  'Nie musisz być magikiem – wystarczy, że dasz kartom twarze swoich bohaterów! 🎩',
  'Wybierz kartę, dowolną kartę... a ja powiem Ci, która to była! 🪄',
  'Abrakadabra! Twój mózg tasuje obrazy szybciej niż krupier w Vegas! ♠️'
];

export function createRaccoon({ size = 'md', pokeLines = POKE } = {}) {
  const figure = h('button', {
    class: 'raccoon-figure',
    type: 'button',
    'aria-label': 'Szop Magik – kliknij, żeby pogłaskać',
    html: RACCOON_SVG
  });
  const svg = figure.querySelector('svg');
  const text = h('span', { class: 'bubble-text' });
  const live = h('span', { class: 'sr-only', 'aria-live': 'polite' });
  const bubble = h('div', { class: 'bubble' }, text, live);
  const el = h('div', { class: `raccoon-wrap raccoon-${size}` }, figure, bubble);

  let typeId = 0, revertT, dead = false;
  let rafId = 0, lastX = 0, lastY = 0;

  function setMood(m, revertMs = 0) {
    svg.dataset.mood = m;
    clearTimeout(revertT);
    if (revertMs) revertT = setTimeout(() => { svg.dataset.mood = 'happy'; }, revertMs);
  }

  async function say(msg, mood = 'happy', { revert = 0, speed = 14 } = {}) {
    const id = ++typeId;
    setMood(mood, revert);
    bubble.classList.add('show');
    live.textContent = msg;
    text.textContent = '';
    for (let i = 1; i <= msg.length; i++) {
      if (id !== typeId) return;
      text.textContent = msg.slice(0, i);
      await sleep(speed);
    }
  }

  function flash(cls, ms) {
    svg.classList.add(cls);
    setTimeout(() => svg.classList.remove(cls), ms);
  }

  function spin() {
    figure.classList.remove('spin'); void figure.offsetWidth;
    figure.classList.add('spin');
    sfx.pop?.();
  }

  figure.addEventListener('click', () => {
    spin();
    say(rand(pokeLines), 'cheer', { revert: 2000 });
  });

  function updateLook() {
    rafId = 0;
    if (dead || !el.isConnected) return;
    const r = svg.getBoundingClientRect();
    const dx = lastX - (r.left + r.width / 2);
    const dy = lastY - (r.top + r.height * .4);
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 220);
    svg.style.setProperty('--px', (dx / d * k * 4).toFixed(2));
    svg.style.setProperty('--py', (dy / d * k * 4).toFixed(2));
  }

  function onMove(e) {
    if (e.pointerType === 'touch' || dead || !el.isConnected) return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (!rafId) {
      rafId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(updateLook) : (updateLook(), 0);
    }
  }
  addEventListener('pointermove', onMove, { passive: true });

  (async function idle() {
    while (!dead) {
      await sleep(rand([3500, 5000, 6500]));
      if (dead || !el.isConnected) continue;
      if (typeof document !== 'undefined' && document.hidden) continue;
      const pick = rand(['ear-twitch', 'tail-fast', 'hop']);
      flash(pick, 800);
    }
  })();

  return {
    el,
    svg,
    say,
    setMood,
    spin,
    wave(ms = 1800) { flash('wave', ms); },
    hop() { flash('hop', 700); },
    destroy() {
      dead = true;
      typeId++;
      clearTimeout(revertT);
      if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      removeEventListener('pointermove', onMove);
      el.remove();
    }
  };
}
