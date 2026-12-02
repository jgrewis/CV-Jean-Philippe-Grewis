// Moteur du tas « En vrac » (section Tas.js) : cartes qu'on attrape et qu'on
// lance. Reecrit sans dependance d'apres l'idee « Draggable Card » ; contrairement
// a la source, l'elan au lacher est reellement applique.
//
// Deux modes, choisis par media query (et revus si elle change) :
//   - table  (souris, >= 48em) : les cartes sont posees en desordre ; on les
//     glisse dans les deux sens, elles gardent leur elan, freinent et rebondissent
//     sur les bords de la zone. Inclinaison au survol et pendant le lancer.
//   - pile   (tactile ou etroit) : cartes empilees ; on balaie celle du dessus
//     sur le cote pour la passer sous la pile. Glisser horizontal seulement :
//     le doigt qui monte ou descend fait defiler la page (touch-action: pan-y).
// Un appui sans deplacement (< 6 px) reste un clic : la carte (un <button>)
// ouvre la visionneuse. Le clic qui suit un deplacement est annule.
// Mouvement reduit : pas d'elan, pas d'inclinaison, pas d'envol ; les cartes
// restent deplacables.
//
// Ecriture seule dans la boucle : positions en variables CSS (--x, --y, --r,
// --tx, --ty, --glare), aucune lecture de mise en page pendant un mouvement.

const TABLE_QUERY = '(min-width: 48em) and (hover: hover) and (pointer: fine)';
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
// En dessous de ce deplacement, c'est un clic. Plus large au doigt : un tap
// tremble de quelques pixels et ne doit pas devenir un glisse.
const DRAG_THRESHOLD = { mouse: 6, touch: 12, pen: 12 };
const CLICK_GUARD_MS = 400; // apres un glisse, le clic qui suit est ignore
const FRICTION = 0.994; // par milliseconde
const BOUNCE = 0.5; // vitesse gardee apres un rebond
const MAX_SPEED = 3; // px/ms
const STOP_SPEED = 0.02; // px/ms
const MAX_TILT = 15; // deg
const HOVER_TILT = 8; // deg
const SPREAD_X = 0.35; // dispersion du tas autour du centre (part de la zone)
const SPREAD_Y = 0.3;
const MAX_ROTATION = 8; // deg, cartes posees
const SWIPE_RATIO = 0.25; // part de la largeur a franchir pour passer la carte
const SWIPE_SPEED = 0.6; // px/ms : ou balayage vif
const SETTLE_MS = 450;
const STALE_MOVE_MS = 80; // lacher apres une pause : pas d'elan

const random = (min, max) => min + Math.random() * (max - min);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * @param {HTMLElement} zone   conteneur positionne des cartes
 * @param {HTMLElement[]} cards cartes (enfants positionnes de zone)
 * @param {{ onOpen: (card: HTMLElement) => void }} options
 * @returns {{ shuffle: () => void, destroy: () => void }}
 */
export function createPile(zone, cards, { onOpen }) {
  const tableMedia = window.matchMedia(TABLE_QUERY);
  const reducedMedia = window.matchMedia(REDUCED_QUERY);
  const state = new Map(cards.map((card) => [card, { x: 0, y: 0, r: 0, vx: 0, vy: 0, tx: 0, ty: 0, w: 0, h: 0 }]));
  let order = [...cards]; // du dessous vers le dessus
  let zoneW = 0;
  let zoneH = 0;
  let mode = '';
  let drag = null;
  let hovered = null;
  let frame = 0;
  let lastTick = 0;
  let settleTimer = 0;
  let lastDrag = { card: null, time: 0 };
  const moving = new Set();

  const reduced = () => reducedMedia.matches;

  // ---------- Rendu ----------

  function paint(card) {
    const s = state.get(card);
    card.style.setProperty('--x', `${s.x.toFixed(1)}px`);
    card.style.setProperty('--y', `${s.y.toFixed(1)}px`);
    card.style.setProperty('--r', `${s.r.toFixed(2)}deg`);
    card.style.setProperty('--tx', `${s.tx.toFixed(2)}deg`);
    card.style.setProperty('--ty', `${s.ty.toFixed(2)}deg`);
  }

  function stackOrder() {
    order.forEach((card, index) => {
      card.style.zIndex = String(index + 1);
      card.classList.toggle('is-top', index === order.length - 1);
    });
  }

  function toTop(card) {
    order = [...order.filter((item) => item !== card), card];
    stackOrder();
  }

  function toBottom(card) {
    order = [card, ...order.filter((item) => item !== card)];
    stackOrder();
  }

  // Transition douce le temps d'un rangement (classe CSS), sauf mouvement reduit.
  function settle() {
    if (reduced()) return;
    zone.classList.add('is-settling');
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => zone.classList.remove('is-settling'), SETTLE_MS);
  }

  // ---------- Mesure et disposition ----------

  function measure() {
    zoneW = zone.clientWidth;
    zoneH = zone.clientHeight;
    cards.forEach((card) => {
      const s = state.get(card);
      s.w = card.offsetWidth;
      s.h = card.offsetHeight;
    });
  }

  function bounds(s) {
    return { maxX: Math.max(0, zoneW - s.w), maxY: Math.max(0, zoneH - s.h) };
  }

  function placeOnTable(card) {
    const s = state.get(card);
    const { maxX, maxY } = bounds(s);
    s.x = clamp(maxX / 2 + random(-SPREAD_X, SPREAD_X) * zoneW, 0, maxX);
    s.y = clamp(maxY / 2 + random(-SPREAD_Y, SPREAD_Y) * zoneH, 0, maxY);
    s.r = random(-MAX_ROTATION, MAX_ROTATION);
  }

  function placeInStack(card, index) {
    const s = state.get(card);
    const { maxX, maxY } = bounds(s);
    s.x = maxX / 2 + random(-6, 6);
    s.y = maxY / 2 + random(-6, 6);
    s.r = index === order.length - 1 ? 0 : random(-6, 6);
  }

  function layout() {
    measure();
    order.forEach((card, index) => {
      const s = state.get(card);
      s.vx = 0;
      s.vy = 0;
      s.tx = 0;
      s.ty = 0;
      if (mode === 'table') placeOnTable(card);
      else placeInStack(card, index);
      paint(card);
    });
    moving.clear();
  }

  // Redimensionnement : on garde la disposition, ramenee dans la zone.
  function refit() {
    measure();
    cards.forEach((card) => {
      const s = state.get(card);
      const { maxX, maxY } = bounds(s);
      if (mode === 'table') {
        s.x = clamp(s.x, 0, maxX);
        s.y = clamp(s.y, 0, maxY);
      } else {
        s.x = maxX / 2;
        s.y = maxY / 2;
      }
      paint(card);
    });
  }

  function applyMode() {
    const next = tableMedia.matches ? 'table' : 'pile';
    if (next === mode) return;
    mode = next;
    zone.dataset.mode = mode;
    layout();
  }

  // ---------- Elan (mode table) ----------

  function tick(now) {
    const dt = Math.min(32, now - lastTick || 16);
    lastTick = now;
    moving.forEach((card) => {
      const s = state.get(card);
      const { maxX, maxY } = bounds(s);
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.x < 0 || s.x > maxX) {
        s.x = clamp(s.x, 0, maxX);
        s.vx = -s.vx * BOUNCE;
      }
      if (s.y < 0 || s.y > maxY) {
        s.y = clamp(s.y, 0, maxY);
        s.vy = -s.vy * BOUNCE;
      }
      const decay = FRICTION ** dt;
      s.vx *= decay;
      s.vy *= decay;
      s.tx *= 0.9;
      s.ty *= 0.9;
      card.style.setProperty('--glare', '0');
      paint(card);
      if (Math.hypot(s.vx, s.vy) < STOP_SPEED && Math.abs(s.tx) + Math.abs(s.ty) < 0.2) {
        s.vx = 0;
        s.vy = 0;
        s.tx = 0;
        s.ty = 0;
        paint(card);
        moving.delete(card);
      }
    });
    frame = moving.size ? requestAnimationFrame(tick) : 0;
  }

  function launch(card) {
    moving.add(card);
    if (!frame) {
      lastTick = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  // ---------- Pointeur ----------

  function resetHover() {
    if (!hovered) return;
    const s = state.get(hovered);
    if (!moving.has(hovered)) {
      s.tx = 0;
      s.ty = 0;
      paint(hovered);
    }
    hovered.style.setProperty('--glare', '0');
    hovered = null;
  }

  // Inclinaison au survol (souris, mode table) : la carte « regarde » le pointeur.
  function hoverTilt(card, event) {
    if (hovered && hovered !== card) resetHover();
    hovered = card;
    if (moving.has(card)) return;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const s = state.get(card);
    s.ty = px * 2 * HOVER_TILT;
    s.tx = -py * 2 * HOVER_TILT;
    card.style.setProperty('--glare', (Math.abs(px) * 0.3).toFixed(2));
    paint(card);
  }

  function onPointerDown(event) {
    if (event.button !== 0 || drag) return;
    const card = event.target.closest('.tas__card');
    if (!card || !state.has(card)) return;
    if (mode === 'pile' && card !== order[order.length - 1]) return;
    const s = state.get(card);
    moving.delete(card);
    s.vx = 0;
    s.vy = 0;
    if (mode === 'table') toTop(card);
    drag = {
      card,
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x0: s.x,
      y0: s.y,
      r0: s.r,
      lastX: s.x,
      lastY: s.y,
      lastT: event.timeStamp,
      active: false,
    };
    card.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (!drag) {
      if (mode !== 'table' || reduced() || event.pointerType !== 'mouse') return;
      const card = event.target.closest('.tas__card');
      if (card) hoverTilt(card, event);
      else resetHover();
      return;
    }
    if (event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.active) {
      if (Math.hypot(dx, dy) < (DRAG_THRESHOLD[event.pointerType] ?? DRAG_THRESHOLD.touch)) return;
      drag.active = true;
      drag.card.classList.add('is-dragging');
      zone.classList.remove('is-settling');
    }
    const s = state.get(drag.card);
    const { maxX, maxY } = bounds(s);
    if (mode === 'table') {
      s.x = clamp(drag.x0 + dx, 0, maxX);
      s.y = clamp(drag.y0 + dy, 0, maxY);
    } else {
      s.x = drag.x0 + dx;
      s.r = drag.r0 + dx * 0.05;
    }
    const dt = event.timeStamp - drag.lastT;
    if (dt > 0) {
      s.vx = clamp(0.8 * ((s.x - drag.lastX) / dt) + 0.2 * s.vx, -MAX_SPEED, MAX_SPEED);
      s.vy = clamp(0.8 * ((s.y - drag.lastY) / dt) + 0.2 * s.vy, -MAX_SPEED, MAX_SPEED);
      drag.lastX = s.x;
      drag.lastY = s.y;
      drag.lastT = event.timeStamp;
    }
    if (mode === 'table' && !reduced()) {
      s.ty = clamp(s.vx * 8, -MAX_TILT, MAX_TILT);
      s.tx = clamp(-s.vy * 8, -MAX_TILT, MAX_TILT);
      drag.card.style.setProperty('--glare', clamp(Math.hypot(s.vx, s.vy) * 0.1, 0, 0.2).toFixed(2));
    }
    paint(drag.card);
  }

  function release(card, s, stale) {
    if (mode === 'table') {
      if (reduced() || stale) {
        s.vx = 0;
        s.vy = 0;
        s.tx = 0;
        s.ty = 0;
        card.style.setProperty('--glare', '0');
        paint(card);
        return;
      }
      launch(card);
      return;
    }
    // Pile : assez loin ou assez vif, la carte passe dessous ; sinon elle revient.
    const dx = s.x - drag.x0;
    const passed = Math.abs(dx) > zoneW * SWIPE_RATIO || (!stale && Math.abs(s.vx) > SWIPE_SPEED);
    settle();
    if (passed) {
      toBottom(card);
      order.forEach((item, index) => {
        placeInStack(item, index);
        paint(item);
      });
    } else {
      s.x = drag.x0;
      s.r = drag.r0;
      paint(card);
    }
    s.vx = 0;
    s.vy = 0;
  }

  function onPointerUp(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const { card, active } = drag;
    if (card.hasPointerCapture(event.pointerId)) card.releasePointerCapture(event.pointerId);
    if (active) {
      card.classList.remove('is-dragging');
      // Annule le clic que le navigateur envoie juste apres (souris). Au doigt,
      // il n'en envoie pas : une marque permanente bloquerait le tap suivant.
      lastDrag = { card, time: performance.now() };
      const s = state.get(card);
      const stale = event.type === 'pointercancel' || event.timeStamp - drag.lastT > STALE_MOVE_MS;
      release(card, s, stale);
    }
    drag = null;
  }

  function onClick(event) {
    const card = event.target.closest('.tas__card');
    if (!card || !state.has(card)) return;
    if (lastDrag.card === card && performance.now() - lastDrag.time < CLICK_GUARD_MS) {
      lastDrag = { card: null, time: 0 };
      event.preventDefault();
      return;
    }
    if (mode === 'table') toTop(card);
    onOpen(card);
  }

  const onPointerLeave = () => resetHover();
  const onMediaChange = () => applyMode();

  let resizeFrame = 0;
  const resizeObserver = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(refit);
  });

  zone.addEventListener('pointerdown', onPointerDown);
  zone.addEventListener('pointermove', onPointerMove);
  zone.addEventListener('pointerup', onPointerUp);
  zone.addEventListener('pointercancel', onPointerUp);
  zone.addEventListener('pointerleave', onPointerLeave);
  zone.addEventListener('click', onClick);
  tableMedia.addEventListener('change', onMediaChange);
  stackOrder();
  applyMode();
  resizeObserver.observe(zone);

  return {
    shuffle() {
      order = order
        .map((card) => ({ card, key: Math.random() }))
        .sort((a, b) => a.key - b.key)
        .map(({ card }) => card);
      stackOrder();
      settle();
      layout();
    },
    destroy() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      window.clearTimeout(settleTimer);
      resizeObserver.disconnect();
      zone.removeEventListener('pointerdown', onPointerDown);
      zone.removeEventListener('pointermove', onPointerMove);
      zone.removeEventListener('pointerup', onPointerUp);
      zone.removeEventListener('pointercancel', onPointerUp);
      zone.removeEventListener('pointerleave', onPointerLeave);
      zone.removeEventListener('click', onClick);
      tableMedia.removeEventListener('change', onMediaChange);
    },
  };
}
