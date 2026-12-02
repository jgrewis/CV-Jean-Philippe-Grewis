// Section #vrac « En vrac » (02/12/2026) : les realisations en tas, facon
// Polaroid, dans lequel on fouille. Contenu : data/tas.js ; moteur du glisser
// et du lancer : utils/fling.js ; vue en grand : components/Viewer.js.
//
// Contrat (pose par Page.js)
// --------------------------
//   export function mountTas(section) -> () => void
//
// Accessibilite : chaque carte est un bouton « Voir en grand : <titre> » qui
// ouvre la visionneuse ; le lancer est un jeu reserve a la souris et au doigt.
// A l'impression, la section est masquee (les memes pieces sont dans
// Realisations).
import { tasPieces, tasEyebrow, tasTitle, tasLeadPointer, tasLeadTouch } from '../../data/tas.js';
import { createEl } from '../../utils/dom.js';
import { miniSrc } from '../../utils/mini.js';
import { createPile } from '../../utils/fling.js';
import { createViewer } from '../Viewer.js';
import { createSectionHead } from './sectionHead.js';

function shuffled(list) {
  return list
    .map((item) => ({ item, key: Math.random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }) => item);
}

function createCard(piece) {
  return createEl('button', {
    className: piece.videoId ? 'tas__card tas__card--video' : 'tas__card',
    attrs: { type: 'button', 'data-piece': piece.id, 'aria-label': `Voir en grand : ${piece.title}` },
    children: [
      createEl('span', {
        className: 'tas__photo',
        children: [
          createEl('img', {
            attrs: {
              src: miniSrc(piece.src, 'tas'),
              alt: '',
              width: piece.width,
              height: piece.height,
              loading: 'lazy',
              decoding: 'async',
              draggable: 'false',
            },
          }),
        ],
      }),
      createEl('span', { className: 'tas__label', text: piece.title, attrs: { 'aria-hidden': 'true' } }),
    ],
  });
}

export function mountTas(section) {
  section.classList.add('section', 'tas');
  const pieces = new Map(tasPieces.map((piece) => [piece.id, piece]));
  const cards = shuffled(tasPieces).map(createCard);
  const zone = createEl('div', { className: 'tas__zone', children: cards });
  const viewer = createViewer();

  const shuffleButton = createEl('button', {
    className: 'tas__shuffle',
    text: 'Remettre en tas',
    attrs: { type: 'button' },
  });

  section.replaceChildren(
    createEl('div', {
      className: 'wrap tas__wrap',
      children: [
        createEl('div', {
          className: 'tas__head',
          children: [
            createSectionHead(section, { eyebrow: tasEyebrow, title: tasTitle }),
            createEl('p', {
              className: 'tas__lead',
              attrs: { 'data-reveal': '', 'data-reveal-delay': 1 },
              children: [
                createEl('span', { className: 'tas__lead--pointer', text: tasLeadPointer }),
                createEl('span', { className: 'tas__lead--touch', text: tasLeadTouch }),
              ],
            }),
          ],
        }),
        zone,
        createEl('div', { className: 'tas__actions', children: [shuffleButton] }),
      ],
    }),
    viewer.element,
  );

  const pile = createPile(zone, cards, {
    onOpen: (card) => viewer.open(pieces.get(card.dataset.piece), card),
  });
  const onShuffle = () => pile.shuffle();
  shuffleButton.addEventListener('click', onShuffle);

  return () => {
    shuffleButton.removeEventListener('click', onShuffle);
    pile.destroy();
    viewer.cleanup();
  };
}
