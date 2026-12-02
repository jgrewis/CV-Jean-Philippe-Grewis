// Section #realisations (lot 2, 01/12/2026 ; « Preuves » renommee le 01/12) : les realisations rangees par
// competence (data/preuves.js), en onglets. Remplace la galerie par support
// (Realisations.js) et la liste d'operations du Parcours.
//
// Contrat (pose par Page.js)
// --------------------------
//   export function mountPreuves(section) -> () => void
//   - section : <section id="preuves"> vide, deja inseree dans <main>.
//   - Retour : retrait des ecouteurs.
//
// Accessibilite : motif « onglets » de l'APG WAI-ARIA (activation automatique).
// Fleches gauche/droite, Debut, Fin ; un seul onglet dans l'ordre de tabulation
// (tabindex itinerant). A l'impression, tous les panneaux s'affichent (CSS).
//
// Mouvement (coupe sous prefers-reduced-motion, cote CSS) : fondu et leger
// glissement du panneau qui arrive ; l'affiche d'une video zoome au survol.
import { competences, preuvesIntro, operationsShownAsCapture } from '../data/preuves.js';
import { realisations } from '../data/realisations.js';
import { evenementielGroups } from '../data/evenementiel.js';
import { createEl, createExternalLink } from '../utils/dom.js';
import { createSectionHead } from './sections/sectionHead.js';
import { createFolderBadge } from './FolderBadge.js';
import { openViewer } from './Viewer.js';

const TITLE = 'Réalisations par compétence';
const EYEBROW = 'Ce que je sais faire';
const VISIBLE_ITEMS = 6; // au-dela : bouton « Voir les autres réalisations »
const ENTER_CLASS = 'is-entering';
const META_SEPARATOR = ' · ';

// ---------- Donnees ----------

function resolveItem(item) {
  if (!item.piece) return item;
  const piece = realisations.find((proof) => proof.src.endsWith(`/${item.piece}.webp`));
  if (!piece) throw new Error(`Preuve introuvable : ${item.piece}`);
  return { ...piece, ...item };
}

function otherOperations() {
  return evenementielGroups
    .flatMap((group) => group.events)
    .filter((event) => !operationsShownAsCapture.includes(event.title));
}

// ---------- Cartes ----------

function createImage(proof) {
  return createEl('img', {
    className: 'preuve__img',
    attrs: {
      src: proof.src,
      alt: proof.alt ?? '',
      width: proof.width,
      height: proof.height,
      loading: 'lazy',
      decoding: 'async',
    },
  });
}

// Video : facade (affiche locale), le lecteur YouTube ne se charge qu'au clic.
function createVideoFacade(proof) {
  const button = createEl('button', {
    className: 'preuve__video',
    attrs: { type: 'button', 'aria-label': `Lire la vidéo : ${proof.title}` },
    children: [
      createImage(proof),
      createEl('span', {
        className: 'preuve__play',
        attrs: { 'aria-hidden': 'true' },
        children: [createEl('span', { className: 'preuve__play-label', text: 'Lire' })],
      }),
    ],
  });
  button.addEventListener(
    'click',
    () => {
      button.replaceWith(
        createEl('iframe', {
          className: 'preuve__player',
          attrs: {
            src: `https://www.youtube.com/embed/${proof.videoId}?autoplay=1&rel=0`,
            title: proof.title,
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

// Image ou capture : un clic l'ouvre dans la visionneuse du site (on ne quitte
// plus la page pour le fichier image seul, retour de JP du 02/12/2026).
function createZoom(proof) {
  const label = proof.kind === 'capture' ? 'Agrandir la capture' : 'Agrandir';
  const button = createEl('button', {
    className: 'preuve__zoom',
    attrs: { type: 'button', 'aria-label': `${label} : ${proof.title}` },
    children: [createImage(proof)],
  });
  button.addEventListener('click', () => openViewer(proof, button));
  return button;
}

function createMedia(proof) {
  if (proof.videoId) return createVideoFacade(proof);
  return createZoom(proof);
}

function createCard(proof) {
  const frame = createEl('div', {
    className: proof.kind === 'capture' ? 'preuve__frame preuve__frame--capture' : 'preuve__frame',
    children: [createMedia(proof)],
  });
  frame.style.setProperty('--ratio', (proof.width / proof.height).toFixed(4));

  const meta = [proof.kind === 'capture' ? 'Publication' : null, proof.date].filter(Boolean).join(META_SEPARATOR);
  const caption = createEl('figcaption', {
    className: 'preuve__caption',
    children: [
      meta ? createEl('p', { className: 'caption preuve__meta', text: meta }) : null,
      createEl('p', { className: 'preuve__title', text: proof.title }),
      proof.context ? createEl('p', { className: 'preuve__context', text: proof.context }) : null,
      proof.role
        ? createEl('p', {
            className: 'preuve__role',
            children: [createEl('span', { className: 'preuve__role-label', text: 'Mon rôle : ' }), document.createTextNode(proof.role)],
          })
        : null,
      proof.href ? createExternalLink(proof.href, proof.hrefLabel ?? 'Source', 'xp__link preuve__link') : null,
      proof.copyright ? createEl('p', { className: 'caption preuve__copyright', text: proof.copyright }) : null,
    ],
  });

  return createEl('li', {
    className: 'preuve',
    children: [createEl('figure', { className: 'preuve__figure', children: [frame, caption] })],
  });
}

// ---------- Panneau d'une competence ----------

function createFacts(competence) {
  if (!competence.facts?.length) return null;
  return createEl('div', {
    className: 'preuves__facts',
    children: [
      createEl('ul', {
        className: 'bullets preuves__fact-list',
        children: competence.facts.map((fact) => createEl('li', { text: fact })),
      }),
      competence.links?.length
        ? createEl('ul', {
            className: 'xp__link-list',
            children: competence.links.map((link) =>
              createEl('li', { children: [createExternalLink(link.url, link.label, 'xp__link')] }),
            ),
          })
        : null,
    ],
  });
}

function createOperations() {
  const operations = otherOperations();
  return createEl('div', {
    className: 'preuves__operations',
    children: [
      createEl('h4', { className: 'caption', text: `Autres opérations conduites · ${operations.length}` }),
      createEl('ul', {
        className: 'preuves__op-list',
        children: operations.map((event) => {
          const link = event.links?.[0];
          return createEl('li', {
            className: 'preuves__op',
            children: [
              createEl('p', { className: 'caption preuves__op-date', text: `${event.date} · ${event.type}` }),
              createEl('p', { className: 'preuves__op-title', text: event.title }),
              link ? createExternalLink(link.url, link.label, 'xp__link') : null,
            ],
          });
        }),
      }),
    ],
  });
}

function createItems(competence, cleanups) {
  const proofs = competence.items.map(resolveItem);
  const first = proofs.slice(0, VISIBLE_ITEMS);
  const rest = proofs.slice(VISIBLE_ITEMS);
  const list = createEl('ul', { className: 'preuves__grid', children: first.map(createCard) });
  if (!rest.length) return [list];

  const moreId = `preuves-${competence.id}-plus`;
  const more = createEl('ul', {
    className: 'preuves__grid preuves__grid--more',
    attrs: { id: moreId },
    children: rest.map(createCard),
  });
  more.hidden = true;
  const label = `Voir les ${rest.length} autres réalisations`;
  const button = createEl('button', {
    className: 'preuves__more-btn',
    text: label,
    attrs: { type: 'button', 'aria-expanded': 'false', 'aria-controls': moreId },
  });
  const onClick = () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Masquer les autres réalisations' : label;
    more.hidden = !open;
  };
  button.addEventListener('click', onClick);
  cleanups.push(() => button.removeEventListener('click', onClick));
  return [list, more, createEl('div', { className: 'preuves__more', children: [button] })];
}

function createPanel(competence, cleanups) {
  const panel = createEl('div', {
    className: 'preuves__panel',
    attrs: {
      id: `preuves-panel-${competence.id}`,
      role: 'tabpanel',
      'aria-labelledby': `preuves-tab-${competence.id}`,
      tabindex: '0',
    },
    children: [
      createEl('h3', { className: 'preuves__panel-title', text: competence.label }),
      createEl('p', { className: 'preuves__panel-intro', text: competence.intro }),
      createFacts(competence),
      ...createItems(competence, cleanups),
      competence.operations ? createOperations() : null,
    ],
  });
  return panel;
}

// ---------- Onglets ----------

function createTab(competence, selected) {
  return createEl('button', {
    className: 'preuves__tab',
    attrs: {
      id: `preuves-tab-${competence.id}`,
      type: 'button',
      role: 'tab',
      'aria-selected': String(selected),
      'aria-controls': `preuves-panel-${competence.id}`,
      tabindex: selected ? '0' : '-1',
    },
    children: [
      createFolderBadge(competence.items.map((item) => resolveItem(item).src)),
      createEl('span', { className: 'preuves__tab-label', text: competence.label }),
      createEl('span', { className: 'preuves__tab-count', text: String(competence.items.length) }),
    ],
  });
}

export function mountPreuves(section) {
  section.classList.add('section', 'preuves');
  const cleanups = [];

  const tabs = competences.map((competence, index) => createTab(competence, index === 0));
  const panels = competences.map((competence) => createPanel(competence, cleanups));
  panels.forEach((panel, index) => {
    panel.hidden = index !== 0;
  });

  const tablist = createEl('div', {
    className: 'preuves__tabs',
    attrs: { role: 'tablist', 'aria-label': 'Compétences' },
    children: tabs,
  });

  let current = 0;
  const select = (index, { focus = false } = {}) => {
    if (index === current) {
      if (focus) tabs[index].focus();
      return;
    }
    tabs[current].setAttribute('aria-selected', 'false');
    tabs[current].setAttribute('tabindex', '-1');
    panels[current].hidden = true;
    tabs[index].setAttribute('aria-selected', 'true');
    tabs[index].setAttribute('tabindex', '0');
    const panel = panels[index];
    panel.hidden = false;
    // Transition : la classe relance l'animation CSS a chaque changement.
    panel.classList.remove(ENTER_CLASS);
    void panel.offsetWidth; // force le redemarrage de l'animation
    panel.classList.add(ENTER_CLASS);
    current = index;
    if (focus) tabs[index].focus();
  };

  const onClick = (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    select(tabs.indexOf(tab));
  };
  const onKeydown = (event) => {
    const last = tabs.length - 1;
    const moves = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key], { focus: true });
  };
  const onAnimationEnd = (event) => event.target.classList.remove(ENTER_CLASS);

  tablist.addEventListener('click', onClick);
  tablist.addEventListener('keydown', onKeydown);
  panels.forEach((panel) => panel.addEventListener('animationend', onAnimationEnd));
  cleanups.push(() => {
    tablist.removeEventListener('click', onClick);
    tablist.removeEventListener('keydown', onKeydown);
    panels.forEach((panel) => panel.removeEventListener('animationend', onAnimationEnd));
  });

  section.replaceChildren(
    createEl('div', {
      className: 'wrap preuves__wrap',
      children: [
        createEl('div', {
          className: 'preuves__head',
          children: [
            createSectionHead(section, { eyebrow: EYEBROW, title: TITLE }),
            createEl('p', { className: 'preuves__lead', text: preuvesIntro, attrs: { 'data-reveal': '', 'data-reveal-delay': 1 } }),
          ],
        }),
        tablist,
        createEl('div', { className: 'preuves__panels', children: panels }),
      ],
    }),
  );

  return () => cleanups.forEach((cleanup) => cleanup());
}
