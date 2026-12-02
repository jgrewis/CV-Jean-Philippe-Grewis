// Barre fixe : monogramme + nom a gauche (retour en haut), ancres de section,
// CV (PDF) et Contact a droite. Des pastilles plutot qu'un bandeau plein : la
// page garde toute sa hauteur ; un voile flou (page.css) empeche seulement le
// texte qui passe dessous de se lire a travers les pastilles (audit du 01/12).
//
// Sous 64em, le CV et le Contact quittent le haut pour la barre basse
// (mountDock) : en haut ne restent que les trois ancres de section.
import { profile, contact } from '../../data/cv.js';
import { createEl } from '../../utils/dom.js';
import { createMonogramSvg } from '../../utils/monogram.js';
import { toTelHref } from '../../utils/tel.js';

const HOME_TARGET = '#hero';
const ANCHORS = [
  { href: '#parcours', label: 'Parcours' },
  { href: '#realisations', label: 'Réalisations' },
  { href: '#competences', label: 'Compétences' },
  { href: '#contact', label: 'Contact', desktopOnly: true },
];
// Section (id) -> ancre allumee quand elle traverse le milieu de l'ecran.
// L'etude de cas fait partie des realisations ; le hero n'allume rien.
const SPY = {
  hero: null,
  parcours: '#parcours',
  'etude-de-cas': '#realisations',
  realisations: '#realisations',
  competences: '#competences',
  vrac: '#realisations',
  contact: '#contact',
};
const MIDDLE_LINE = '-50% 0px -50% 0px';

const DOCK_LABELS = { call: 'Appeler', email: 'E-mail' };

function createPdfLink(className) {
  return createEl('a', {
    className,
    attrs: { href: contact.pdf.url, download: '', type: 'application/pdf', 'aria-label': contact.pdf.label },
    children: [
      createEl('span', { className: 'bar__pdf-long', text: contact.pdf.label }),
      createEl('span', { className: 'bar__pdf-short', text: contact.pdf.shortLabel, attrs: { 'aria-hidden': 'true' } }),
    ],
  });
}

export function mountBar(header) {
  header.classList.add('bar');

  const home = createEl('a', {
    className: 'bar__chip bar__home',
    attrs: { href: HOME_TARGET },
    children: [
      createMonogramSvg('bar__mono'),
      createEl('span', { className: 'bar__name', text: profile.name }),
    ],
  });

  const anchors = ANCHORS.map(({ href, label, desktopOnly }) =>
    createEl('a', {
      className: `bar__chip bar__link bar__anchor${desktopOnly ? ' bar__desktop' : ''}`,
      text: label,
      attrs: { href },
    }),
  );
  if (contact.pdf) anchors.splice(ANCHORS.length - 1, 0, createPdfLink('bar__chip bar__link bar__link--pdf bar__desktop'));

  const nav = createEl('nav', {
    className: 'bar__nav',
    attrs: { 'aria-label': 'Navigation principale' },
    children: anchors,
  });

  header.replaceChildren(home, nav);
  return watchActive(nav);
}

function watchActive(nav) {
  if (!('IntersectionObserver' in window)) return undefined;
  const links = [...nav.querySelectorAll('.bar__anchor')];
  const setActive = (href) =>
    links.forEach((link) => {
      if (link.getAttribute('href') === href) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(SPY[entry.target.id]);
      });
    },
    { rootMargin: MIDDLE_LINE },
  );
  // Les sections sont creees avant le montage de la barre (Page.js).
  Object.keys(SPY).forEach((id) => {
    const target = document.getElementById(id);
    if (target) observer.observe(target);
  });
  return () => observer.disconnect();
}

/**
 * Barre basse mobile (< 64em) : Appeler, E-mail, CV. Placee apres le pied de
 * page dans le DOM pour que le lien d'evitement reste le premier element focusable.
 * @param {HTMLElement} dock  <nav> vide
 */
export function mountDock(dock) {
  dock.classList.add('dock');
  dock.setAttribute('aria-label', 'Contact rapide');
  const items = [
    contact.phone ? createEl('a', { className: 'dock__link', text: DOCK_LABELS.call, attrs: { href: toTelHref(contact.phone) } }) : null,
    contact.email ? createEl('a', { className: 'dock__link', text: DOCK_LABELS.email, attrs: { href: `mailto:${contact.email}` } }) : null,
    contact.pdf ? createPdfLink('dock__link dock__link--pdf') : null,
  ];
  dock.replaceChildren(...items.filter(Boolean));
}
