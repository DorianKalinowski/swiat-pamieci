import { h, rand, sleep } from './dom.js';
import { sfx } from './sound.js';

const SVG = `
<svg class="cat" viewBox="0 0 200 230" data-mood="happy" aria-hidden="true">
  <defs>
    <radialGradient id="cat-shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000" stop-opacity=".3"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cat-fur" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffc978"/>
      <stop offset="55%" stop-color="#ffb35c"/>
      <stop offset="100%" stop-color="#f28d35"/>
    </linearGradient>
    <linearGradient id="cat-tail-g" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f28d35"/>
      <stop offset="100%" stop-color="#ffc978"/>
    </linearGradient>
    <radialGradient id="cat-belly" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fff8ee"/>
      <stop offset="100%" stop-color="#ffe1ba"/>
    </radialGradient>
    <radialGradient id="cat-blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff5e86" stop-opacity=".75"/>
      <stop offset="100%" stop-color="#ff5e86" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cat-collar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#14b8a6"/>
      <stop offset="50%" stop-color="#3ef0c0"/>
      <stop offset="100%" stop-color="#0d9488"/>
    </linearGradient>
    <radialGradient id="cat-bell" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="55%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </radialGradient>
  </defs>
  <ellipse cx="100" cy="222" rx="60" ry="7" fill="url(#cat-shadow)"/>
  <g class="all">
    <g class="tail">
      <path d="M140 190 C 196 196, 202 128, 172 108" stroke="url(#cat-tail-g)" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M172 108 C 168 102, 166 100, 164 98" stroke="#fff6ea" stroke-width="17" fill="none" stroke-linecap="round"/>
    </g>
    <g class="body">
      <ellipse cx="100" cy="170" rx="52" ry="48" fill="url(#cat-fur)"/>
      <ellipse cx="100" cy="180" rx="31" ry="34" fill="url(#cat-belly)"/>
      <path d="M90 148 q10 7 20 0 q-5 9 -10 9 q-5 0 -10 -9z" fill="#fffaf2" opacity=".85"/>
    </g>
    <path class="arm arm-l" d="M62 152 q-14 22 -6 44" stroke="url(#cat-fur)" stroke-width="17" stroke-linecap="round" fill="none"/>
    <path class="arm arm-r" d="M138 152 q14 22 6 44" stroke="url(#cat-fur)" stroke-width="17" stroke-linecap="round" fill="none"/>
    <ellipse cx="80" cy="214" rx="17" ry="9" fill="#f59a3c"/>
    <ellipse cx="120" cy="214" rx="17" ry="9" fill="#f59a3c"/>
    <ellipse cx="80" cy="214" rx="8" ry="4.5" fill="#ffd9b3"/>
    <ellipse cx="120" cy="214" rx="8" ry="4.5" fill="#ffd9b3"/>
    <g class="collar">
      <path d="M68 135 Q100 148 132 135" stroke="url(#cat-collar)" stroke-width="8.5" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="146" r="8" fill="url(#cat-bell)" stroke="#b45309" stroke-width="1.4"/>
      <path d="M100 141.5 l1.3 2.7 3 .4 -2.2 2 .5 3 -2.6-1.4 -2.6 1.4 .5-3 -2.2-2 3-.4z" fill="#fffbeb"/>
    </g>
    <g class="head">
      <g class="ear ear-l">
        <path d="M48 76 L52 20 L96 54 Z" fill="url(#cat-fur)"/>
        <path d="M58 64 L60 36 L82 54 Z" fill="#ff9db5"/>
      </g>
      <g class="ear ear-r">
        <path d="M152 76 L148 20 L104 54 Z" fill="url(#cat-fur)"/>
        <path d="M142 64 L140 36 L118 54 Z" fill="#ff9db5"/>
      </g>
      <ellipse cx="100" cy="92" rx="60" ry="52" fill="url(#cat-fur)"/>
      <ellipse cx="80" cy="56" rx="22" ry="9" fill="#fff8e8" opacity=".24" transform="rotate(-12 80 56)"/>
      <path d="M100 42 v14 M86 45 l3 12 M114 45 l-3 12" stroke="#e07420" stroke-width="5" stroke-linecap="round"/>
      <path d="M47 86 l11 3 M45 95 l12 1 M153 86 l-11 3 M155 95 l-12 1" stroke="#e07420" stroke-width="3.6" stroke-linecap="round" opacity=".8"/>
      <circle cx="64" cy="106" r="11" fill="url(#cat-blush)"/>
      <circle cx="136" cy="106" r="11" fill="url(#cat-blush)"/>
      <ellipse cx="93" cy="111" rx="9" ry="6" fill="#fffaf2" opacity=".85"/>
      <ellipse cx="107" cy="111" rx="9" ry="6" fill="#fffaf2" opacity=".85"/>
      <g class="eyes">
        <g class="eye-slot" transform="translate(76 90)"><g class="eye"><ellipse rx="11.5" ry="14.5" fill="#2b2140"/><ellipse rx="9.5" ry="12" fill="none" stroke="#8b5cf6" stroke-width="1.3" opacity=".55"/><g class="pupil"><circle cx="3" cy="-5" r="4.8" fill="#fff"/><circle cx="-3" cy="4" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="1" r="1.3" fill="#fff" opacity=".95"/></g></g></g>
        <g class="eye-slot" transform="translate(124 90)"><g class="eye"><ellipse rx="11.5" ry="14.5" fill="#2b2140"/><ellipse rx="9.5" ry="12" fill="none" stroke="#8b5cf6" stroke-width="1.3" opacity=".55"/><g class="pupil"><circle cx="3" cy="-5" r="4.8" fill="#fff"/><circle cx="-3" cy="4" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="1" r="1.3" fill="#fff" opacity=".95"/></g></g></g>
      </g>
      <g class="eyes-closed" fill="none" stroke="#2b2140" stroke-width="5" stroke-linecap="round"><path d="M64 94 Q76 78 88 94"/><path d="M112 94 Q124 78 136 94"/></g>
      <path d="M94 104 h12 l-6 7 z" fill="#ff668a"/>
      <circle cx="98" cy="106" r="1.2" fill="#fff" opacity=".7"/>
      <path class="mouth m-smile" d="M100 111 q-8 11 -17 4 M100 111 q8 11 17 4" stroke="#2b2140" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path class="mouth m-open" d="M86 114 q14 22 28 0 z" fill="#2b2140"/>
      <path class="mouth m-sad" d="M86 123 q14 -13 28 0" stroke="#2b2140" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path class="tear" d="M62 106 q-5 9 0 12 q5 -3 0 -12z" fill="#7fd6ff"/>
      <g stroke="#2b2140" stroke-width="2" stroke-linecap="round" opacity=".55"><path d="M52 108 l-24 -5 M52 114 l-24 5 M148 108 l24 -5 M148 114 l24 5"/></g>
    </g>
  </g>
</svg>`;

const POKE = [
  'Miau! Łaskoczesz mnie! 😸',
  'Mrrrau! Kręcę się z radości! 🐾',
  'Hej! Wracamy do ćwiczeń? Razem pobijemy rekord! ✨',
  'Wiesz, że koty śpią 16 godzin? Ty ćwicz pamięć!',
  'Mruuu… ale fajnie! Twój mózg jest niesamowity! 🧠',
  'Głaszcz, głaszcz! Każde głaskanie to +10 do koncentracji! 🐱'
];

export function createCat({ size = 'md', pokeLines = POKE } = {}) {
  const figure = h('button', { class: 'cat-figure', type: 'button', 'aria-label': 'Kot Mruczek – kliknij, żeby pogłaskać', html: SVG });
  const svg = figure.querySelector('svg');
  const text = h('span', { class: 'bubble-text' });
  const live = h('span', { class: 'sr-only', 'aria-live': 'polite' });
  const bubble = h('div', { class: 'bubble' }, text, live);
  const el = h('div', { class: `cat-wrap cat-${size}` }, figure, bubble);

  let typeId = 0, revertT, wasConnected = false, born = Date.now(), dead = false;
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
    sfx.meow();
  }

  figure.addEventListener('click', () => {
    spin();
    say(rand(pokeLines), 'cheer', { revert: 1800 });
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
      await sleep(4500 + Math.random() * 4500);
      if (el.isConnected) wasConnected = true;
      else if (wasConnected || Date.now() - born > 30000) break;
      else continue;
      if (typeof document !== 'undefined' && document.hidden) continue;
      flash(rand(['ear-twitch', 'tail-fast', 'hop']), 900);
    }
    removeEventListener('pointermove', onMove);
  })();

  return {
    el, say, setMood, spin,
    wave(ms = 1800) { flash('wave', ms); },
    hop() { flash('hop', 700); },
    hide() { bubble.classList.remove('show'); typeId++; },
    set pokeLines(l) { pokeLines = l; },
    destroy() {
      dead = true;
      typeId++;
      clearTimeout(revertT);
      if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      removeEventListener('pointermove', onMove);
    }
  };
}
