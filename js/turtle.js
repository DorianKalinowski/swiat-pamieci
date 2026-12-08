import { h, rand, sleep } from './dom.js';
import { sfx } from './sound.js';

const TURTLE_SVG = `
<svg class="turtle" viewBox="0 0 200 230" data-mood="happy" aria-hidden="true">
  <defs>
    <radialGradient id="turtle-shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000" stop-opacity=".3"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="turtle-skin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4ade80"/>
      <stop offset="55%" stop-color="#2ecc71"/>
      <stop offset="100%" stop-color="#1e8449"/>
    </linearGradient>
    <linearGradient id="turtle-shell" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#27ae60"/>
      <stop offset="100%" stop-color="#145a32"/>
    </linearGradient>
    <radialGradient id="turtle-dial" cx="45%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#fffbeb"/>
      <stop offset="100%" stop-color="#f9e79f"/>
    </radialGradient>
    <linearGradient id="turtle-brass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="60%" stop-color="#d4ac0d"/>
      <stop offset="100%" stop-color="#9a7d0a"/>
    </linearGradient>
    <radialGradient id="turtle-blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff5e86" stop-opacity=".7"/>
      <stop offset="100%" stop-color="#ff5e86" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="100" cy="222" rx="60" ry="7" fill="url(#turtle-shadow)"/>
  <g class="all">
    <!-- Płetwy / łapki tylne -->
    <ellipse cx="50" cy="195" rx="20" ry="12" fill="#229954" transform="rotate(-20 50 195)"/>
    <ellipse cx="150" cy="195" rx="20" ry="12" fill="#229954" transform="rotate(20 150 195)"/>
    <ellipse cx="40" cy="197" rx="4" ry="3" fill="#145a32"/>
    <ellipse cx="160" cy="197" rx="4" ry="3" fill="#145a32"/>

    <!-- Skorupa żółwia z motywem zegara -->
    <g class="shell">
      <ellipse cx="100" cy="165" rx="64" ry="52" fill="#145a32"/>
      <ellipse cx="100" cy="165" rx="57" ry="45" fill="url(#turtle-shell)"/>
      <circle cx="100" cy="165" r="34" fill="url(#turtle-dial)" stroke="url(#turtle-brass)" stroke-width="3.5"/>
      <rect x="99" y="135" width="2" height="6" fill="#7d6608"/>
      <rect x="99" y="189" width="2" height="6" fill="#7d6608"/>
      <rect x="70" y="164" width="6" height="2" fill="#7d6608"/>
      <rect x="124" y="164" width="6" height="2" fill="#7d6608"/>
      <line class="clock-hand-hour" x1="100" y1="165" x2="100" y2="147" stroke="#7d6608" stroke-width="3" stroke-linecap="round"/>
      <line class="clock-hand-min" x1="100" y1="165" x2="117" y2="165" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="100" cy="165" r="3.8" fill="#d4ac0d"/>
      <path d="M50 150 Q70 142 80 152" stroke="#145a32" stroke-width="2.5" fill="none"/>
      <path d="M150 150 Q130 142 120 152" stroke="#145a32" stroke-width="2.5" fill="none"/>
      <path d="M52 180 Q70 186 82 178" stroke="#145a32" stroke-width="2.5" fill="none"/>
      <path d="M148 180 Q130 186 118 178" stroke="#145a32" stroke-width="2.5" fill="none"/>
    </g>

    <!-- Płetwy / łapki przednie machające -->
    <path class="arm arm-l" d="M46 142 q-22 18 -10 38" stroke="url(#turtle-skin)" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path class="arm arm-r" d="M154 142 q22 18 10 38" stroke="url(#turtle-skin)" stroke-width="16" stroke-linecap="round" fill="none"/>
    <ellipse cx="78" cy="216" rx="15" ry="8" fill="#1e8449"/>
    <ellipse cx="122" cy="216" rx="15" ry="8" fill="#1e8449"/>

    <!-- Głowa żółwika -->
    <g class="head">
      <ellipse cx="100" cy="92" rx="54" ry="46" fill="url(#turtle-skin)"/>
      <ellipse cx="82" cy="58" rx="16" ry="6" fill="#fff" opacity=".2" transform="rotate(-10 82 58)"/>
      <ellipse cx="100" cy="106" rx="36" ry="24" fill="#a9dfbf" opacity=".6"/>
      <circle cx="66" cy="104" r="11" fill="url(#turtle-blush)"/>
      <circle cx="134" cy="104" r="11" fill="url(#turtle-blush)"/>
      <!-- Złota czapeczka zegarmistrza -->
      <ellipse cx="100" cy="50" rx="19" ry="4.5" fill="url(#turtle-brass)"/>
      <path d="M92 49 L94 37 L106 37 L108 49 Z" fill="#b7950b"/>
      <circle cx="100" cy="36" r="3.4" fill="#fef08a"/>

      <!-- Oczy w bezpiecznych slotach -->
      <g class="eyes">
        <g class="eye-slot" transform="translate(76 90)"><g class="eye"><ellipse rx="11.5" ry="14.5" fill="#145a32"/><ellipse rx="9.5" ry="12" fill="none" stroke="#3ef0c0" stroke-width="1.3" opacity=".55"/><g class="pupil"><circle cx="3" cy="-5" r="4.8" fill="#fff"/><circle cx="-3" cy="4" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="1" r="1.3" fill="#fff" opacity=".95"/></g></g></g>
        <g class="eye-slot" transform="translate(124 90)"><g class="eye"><ellipse rx="11.5" ry="14.5" fill="#145a32"/><ellipse rx="9.5" ry="12" fill="none" stroke="#3ef0c0" stroke-width="1.3" opacity=".55"/><g class="pupil"><circle cx="3" cy="-5" r="4.8" fill="#fff"/><circle cx="-3" cy="4" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="1" r="1.3" fill="#fff" opacity=".95"/></g></g></g>
      </g>
      <g class="eyes-closed" fill="none" stroke="#145a32" stroke-width="5" stroke-linecap="round">
        <path d="M64 94 Q76 78 88 94"/>
        <path d="M112 94 Q124 78 136 94"/>
      </g>
      <circle cx="96" cy="105" r="1.5" fill="#145a32"/>
      <circle cx="104" cy="105" r="1.5" fill="#145a32"/>
      <path class="mouth m-smile" d="M100 110 q-9 8 -16 2 M100 110 q9 8 16 2" stroke="#145a32" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="mouth m-open" d="M88 112 q12 18 24 0 z" fill="#145a32"/>
      <path class="mouth m-sad" d="M88 120 q12 -12 24 0" stroke="#145a32" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="tear" d="M62 104 q-5 9 0 12 q5 -3 0 -12z" fill="#7fd6ff"/>
    </g>
  </g>
</svg>`;

const POKE = [
  'Tik-tak! Jestem Żółwik Zegarowy 🐢 Znam dzień tygodnia każdej daty w historii!',
  'Nie spiesz się! Kalendarz to tylko prosty rytm: 4.04, 6.06, 8.08, 10.10, 12.12! ⏱️',
  'Nawet żółw potrafi obliczyć dzień tygodnia w 3 sekundy. Nauczę Cię tego krok po kroku! ⏳',
  'Dzień Sądu (Doomsday) brzmi groźnie, ale to po prostu nasza niezawodna kotwica w czasie! ⚓',
  'Pamięć i czas to najlepsi przyjaciele! Sprawdźmy dowolny rok i dzień! 📅',
  'Spokojnie, precyzyjnie i bez stresu – Twój mózg to najdokładniejszy zegar! 🕰️'
];

export function createTurtle({ size = 'md', pokeLines = POKE } = {}) {
  const figure = h('button', {
    class: 'turtle-figure',
    type: 'button',
    'aria-label': 'Żółwik Zegarowy – kliknij, żeby pogłaskać',
    html: TURTLE_SVG
  });
  const svg = figure.querySelector('svg');
  const text = h('span', { class: 'bubble-text' });
  const live = h('span', { class: 'sr-only', 'aria-live': 'polite' });
  const bubble = h('div', { class: 'bubble' }, text, live);
  const el = h('div', { class: `turtle-wrap turtle-${size}` }, figure, bubble);

  let typeId = 0, revertT, dead = false, wasConnected = false, born = Date.now();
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
      if (i % 3 === 0) sfx.purr();
      await sleep(speed);
    }
    if (revert) {
      clearTimeout(revertT);
      revertT = setTimeout(() => {
        if (id === typeId) {
          bubble.classList.remove('show');
          svg.dataset.mood = 'happy';
        }
      }, revert);
    }
  }

  function flash(cls, ms) {
    svg.classList.add(cls);
    setTimeout(() => svg.classList.remove(cls), ms);
  }

  function spin() {
    figure.classList.remove('spin'); void figure.offsetWidth;
    figure.classList.add('spin');
    sfx.tick?.();
  }

  function hideBubble() {
    typeId++;
    bubble.classList.remove('show');
  }

  function poke() {
    spin();
    setMood('cheer', 1500);
    const line = pokeLines[rand(0, pokeLines.length - 1)];
    say(line, 'cheer', { revert: 3200 });
  }
  figure.addEventListener('click', poke);

  function lookAt(x, y) {
    if (dead || !el.isConnected || svg.dataset.mood === 'sleep') return;
    const r = svg.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height * .4);
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 220);
    svg.style.setProperty('--px', (dx / d * k * 4).toFixed(2));
    svg.style.setProperty('--py', (dy / d * k * 4).toFixed(2));
  }

  function updateLook() {
    rafId = 0;
    lookAt(lastX, lastY);
  }

  const onMove = e => {
    if (e.pointerType === 'touch' || dead || !el.isConnected) return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (!rafId) {
      rafId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(updateLook) : (updateLook(), 0);
    }
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  (async function idle() {
    while (!dead) {
      await sleep(4500 + Math.random() * 4500);
      if (el.isConnected) wasConnected = true;
      else if (wasConnected || Date.now() - born > 30000) break;
      else continue;
      if (typeof document !== 'undefined' && document.hidden) continue;
      flash(rand(['hop', 'wave']), 900);
    }
    window.removeEventListener('pointermove', onMove);
  })();

  return {
    el,
    svg,
    setMood,
    say,
    hideBubble,
    poke,
    spin,
    wave(ms = 1800) { flash('wave', ms); },
    hop() { flash('hop', 700); },
    lookAt,
    destroy() {
      dead = true;
      typeId++;
      clearTimeout(revertT);
      if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    }
  };
}

export function createTurtleAvatar(mood = 'happy', size = 56) {
  const wrap = h('div', {
    class: 'turtle-avatar',
    style: `width:${size}px;height:${size}px;display:inline-flex;align-items:center;justify-content:center;`,
    html: TURTLE_SVG
  });
  const svg = wrap.querySelector('svg');
  svg.dataset.mood = mood;
  return wrap;
}
