// Monte la page qui defile dans #app : calque de fond (teinte + lignes
// topographiques), barre fixe, <main> et ses sections, pied de page Contact.
//
// Chaque section est creee VIDE ici (id, data-tone), inseree dans le DOM, puis
// confiee a son module de montage : un module peut donc mesurer sa section. Les
// modules recoivent l'element et renvoient eventuellement une fonction de
// nettoyage. Les apparitions [data-reveal] sont ensuite enregistrees aupres de
// l'observateur partage (utils/reveal.js).
import { createEl } from '../utils/dom.js';
import { observeReveal, disconnectReveal } from '../utils/reveal.js';
import { watchTones } from '../utils/tone.js';
import { createTopoSvg } from '../utils/topo.js';
import { mountHero } from './Hero.js';
import { mountPreuves } from './Preuves.js';
import { mountBar, mountDock } from './sections/Bar.js';
import { mountParcours } from './sections/Parcours.js';
import { mountEtudeDeCas } from './sections/EtudeDeCas.js';
import { mountCompetences } from './sections/Competences.js';
import { mountTas } from './sections/Tas.js';
import { mountContact } from './sections/Contact.js';
import { createMarquee } from './Marquee.js';
import { observeMotion } from '../utils/motion.js';

const MAIN_ID = 'contenu'; // cible du lien d'evitement (index.html)

// Ordre de la page (reconstruction du 15/11 : chaque chose dite une seule
// fois). tone : teinte du fond quand la section traverse le milieu de l'ecran ;
// l'alternance donne le rythme "fond qui change".
// Parcours d'un seul tenant (audit du 01/12) : m2A puis Hyper U, GR Strategie
// et U Centrale Est a la suite, avant l'etude de cas et les preuves. Coupe en
// deux, il cachait Hyper U (8 ans de prive) a l'ecran 11.
const SECTIONS = [
  { id: 'hero', tone: 'base', mount: mountHero },
  { id: 'parcours', tone: 'alt', mount: mountParcours },
  { id: 'etude-de-cas', tone: 'base', mount: mountEtudeDeCas },
  { id: 'realisations', tone: 'alt', mount: mountPreuves },
  { id: 'competences', tone: 'base', mount: mountCompetences },
  // Tas « En vrac » (02/12/2026) : les memes realisations, a fouiller, avant le contact.
  { id: 'vrac', tone: 'alt', mount: mountTas },
];

function createBackdrop() {
  return createEl('div', {
    className: 'backdrop',
    attrs: { 'aria-hidden': 'true' },
    children: [createEl('div', { className: 'backdrop__tone' }), createTopoSvg('backdrop__topo')],
  });
}

function run(mount, element, cleanups) {
  const cleanup = mount(element);
  if (typeof cleanup === 'function') cleanups.push(cleanup);
}

/**
 * @param {HTMLElement} root  conteneur #app
 * @returns {() => void} demontage complet (observateurs, ecouteurs des sections)
 */
export function mountPage(root) {
  const cleanups = [];

  const bar = createEl('header', { className: 'page__bar' });
  const main = createEl('main', { className: 'page__main', attrs: { id: MAIN_ID, tabindex: '-1' } });
  const sections = SECTIONS.map(({ id, tone }) => createEl('section', { attrs: { id, 'data-tone': tone } }));
  main.append(...sections);
  // Bandeau defilant (lot 3) : respiration entre les preuves et les competences.
  const marquee = createMarquee();
  main.insertBefore(marquee.element, main.querySelector('#competences'));
  cleanups.push(marquee.cleanup);
  const footer = createEl('footer', { attrs: { id: 'contact' } });
  const dock = createEl('nav');

  root.replaceChildren(createBackdrop(), bar, main, footer, dock);

  run(mountBar, bar, cleanups);
  run(mountDock, dock, cleanups);
  SECTIONS.forEach(({ mount }, index) => run(mount, sections[index], cleanups));
  run(mountContact, footer, cleanups);

  cleanups.push(observeReveal(root), watchTones(sections), disconnectReveal, observeMotion(root));

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    root.replaceChildren();
  };
}
