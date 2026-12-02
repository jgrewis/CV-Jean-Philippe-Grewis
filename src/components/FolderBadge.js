// Dossier a images (idee « Images Badge » adoptee par JP le 02/12/2026, reecrite
// sans dependance) : une icone de dossier d'ou depassent trois miniatures.
// L'eventail s'ouvre au survol, au focus clavier et sur l'onglet selectionne
// (cote CSS, folder.css) : sans souris, l'onglet actif montre toujours le sien.
// Decoratif (aria-hidden) : l'intitule de l'onglet porte l'information.
import { createEl } from '../utils/dom.js';
import { miniSrc } from '../utils/mini.js';

const MAX_IMAGES = 3;

/** @param {string[]} sources chemins des images d'origine */
export function createFolderBadge(sources) {
  const images = sources.slice(0, MAX_IMAGES).map((src, index, list) =>
    createEl('span', {
      className: 'folder__sheet',
      // Position dans l'eventail : -1 (gauche), 0 (centre), 1 (droite).
      attrs: {
        style: `--i: ${index}; --fan: ${list.length === 1 ? 0 : index - (list.length - 1) / 2}; --depth: ${list.length - 1 - index}`,
      },
      children: [
        createEl('img', {
          attrs: { src: miniSrc(src, 'dossier'), alt: '', width: 96, height: 64, loading: 'lazy', decoding: 'async' },
        }),
      ],
    }),
  );
  return createEl('span', {
    className: 'folder',
    attrs: { 'aria-hidden': 'true' },
    children: [createEl('span', { className: 'folder__back' }), ...images, createEl('span', { className: 'folder__front' })],
  });
}
