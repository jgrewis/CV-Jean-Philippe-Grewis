// Visionneuse (arbitrage A2 de JP, 02/12/2026) : une piece en grand dans un
// <dialog> natif, avec sa legende (date, titre, contexte, role, copyright).
// <dialog> gere le piege du focus et la fermeture par Echap ; on ajoute la
// croix, le clic a cote, et le retour du focus sur la carte d'origine.
// Video : facade (affiche), le lecteur YouTube ne se charge qu'au clic, et il
// est retire a la fermeture (la lecture s'arrete).
// Une seule visionneuse pour tout le site (openViewer) : Realisations et le tas
// « En vrac » la partagent, ce qui garde l'id du titre unique.
import { createEl, createExternalLink } from '../utils/dom.js';

function createMedia(piece) {
  const image = createEl('img', {
    className: 'viewer__img',
    attrs: { src: piece.src, alt: piece.alt ?? '', width: piece.width, height: piece.height, decoding: 'async' },
  });
  if (!piece.videoId) return image;

  const button = createEl('button', {
    className: 'viewer__video',
    attrs: { type: 'button', 'aria-label': `Lire la vidéo : ${piece.title}` },
    children: [image, createEl('span', { className: 'viewer__play', attrs: { 'aria-hidden': 'true' } })],
  });
  button.addEventListener(
    'click',
    () => {
      button.replaceWith(
        createEl('iframe', {
          className: 'viewer__player',
          attrs: {
            src: `https://www.youtube.com/embed/${piece.videoId}?autoplay=1&rel=0`,
            title: piece.title,
            allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
            allowfullscreen: '',
          },
        }),
      );
    },
    { once: true },
  );
  return button;
}

function createCaption(piece) {
  const meta = [piece.kind === 'capture' ? 'Publication' : null, piece.date].filter(Boolean).join(' · ');
  return createEl('figcaption', {
    className: 'viewer__caption',
    children: [
      meta ? createEl('p', { className: 'caption', text: meta }) : null,
      createEl('h2', { className: 'viewer__title', text: piece.title, attrs: { id: 'viewer-title' } }),
      piece.context ? createEl('p', { className: 'viewer__text', text: piece.context }) : null,
      piece.role
        ? createEl('p', {
            className: 'viewer__text',
            children: [createEl('strong', { text: 'Mon rôle : ' }), document.createTextNode(piece.role)],
          })
        : null,
      piece.href ? createExternalLink(piece.href, piece.hrefLabel ?? 'Source', 'xp__link') : null,
      piece.copyright ? createEl('p', { className: 'caption', text: piece.copyright }) : null,
    ],
  });
}

/** @returns {{ element: HTMLDialogElement, open: (piece: object, opener?: HTMLElement) => void, cleanup: () => void }} */
export function createViewer() {
  const figure = createEl('figure', { className: 'viewer__figure' });
  const close = createEl('button', {
    className: 'viewer__close',
    attrs: { type: 'button', 'aria-label': 'Fermer' },
    children: [createEl('span', { text: '×', attrs: { 'aria-hidden': 'true' } })],
  });
  const element = createEl('dialog', {
    className: 'viewer',
    attrs: { 'aria-labelledby': 'viewer-title' },
    // Contenu dans un conteneur : le <dialog> lui-meme ne recoit que les clics du voile.
    children: [createEl('div', { className: 'viewer__inner', children: [close, figure] })],
  });

  let opener = null;
  const onClose = () => {
    figure.replaceChildren(); // coupe une video en cours
    opener?.focus();
    opener = null;
  };
  const onCloseClick = () => element.close();
  // Clic sur le voile (hors du contenu) : la cible est le <dialog> lui-meme.
  const onBackdrop = (event) => {
    if (event.target === element) element.close();
  };

  element.addEventListener('close', onClose);
  element.addEventListener('click', onBackdrop);
  close.addEventListener('click', onCloseClick);

  return {
    element,
    open(piece, from) {
      opener = from ?? null;
      figure.replaceChildren(createMedia(piece), createCaption(piece));
      if (!element.open) element.showModal();
      close.focus();
    },
    cleanup() {
      element.removeEventListener('close', onClose);
      element.removeEventListener('click', onBackdrop);
      close.removeEventListener('click', onCloseClick);
      if (element.open) element.close();
    },
  };
}

let shared = null;

/** Ouvre la visionneuse partagee (creee au premier appel, a la fin du <body>). */
export function openViewer(piece, opener) {
  if (!shared) {
    shared = createViewer();
    document.body.append(shared.element);
  }
  shared.open(piece, opener);
}
