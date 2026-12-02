// Section « En vrac » (idee « Draggable Card » adoptee par JP le 02/12/2026) :
// les pieces du tas, par nom de fichier sans extension. Aucune donnee n'est
// dupliquee : titre, date, role, legende et video viennent de realisations.js
// et preuves.js (sources uniques). Arbitrage A3 de JP : toutes les realisations,
// les videos m2A TV, trois captures m2A et trois captures Hyper U ; pas les
// photos de lieux d'evenementiel.js. L'ordre est tire au hasard a l'affichage.
import { realisations } from './realisations.js';
import { competences } from './preuves.js';

const PIECES = [
  // Realisations (realisations.js)
  'mockup-4x3-challenge-velo',
  'mockup-mupi-challenge-velo',
  'affichage-bache-cryotherapie',
  'mockup-magazines-bureau',
  'print-fiche-rando-circuit-igeltal',
  'print-trophee-challenge-velo',
  'print-diplome-olympiades-natation',
  'print-affiche-baigneurs-ouvrez-l-oeil',
  'signaletique-habillage-bravo-a-nos-clubs',
  'signaletique-baches-patinoire-m2a-le-mag',
  'signaletique-drapeau-base-nautique',
  'signaletique-reglementation-baignade-reiningue',
  'signaletique-stickage-velocite-challenge-velo',
  'web-instagram-covoiturage',
  'web-post-baigneurs-ouvrez-l-oeil',
  'video-accompagnement-performance-sportive',
  'situation-bus-solea-plan-climat',
  'situation-facade-csra',
  'situation-haut-de-porte-evenements-sportifs',
  // Videos m2A TV (preuves.js)
  'video-challenge-velo-2026',
  'video-vma-championnes',
  'video-yann-ehrlacher',
  'video-surveillant-sauveteur',
  // Captures m2A (preuves.js)
  'capture-m2a-simone-veil',
  'capture-m2a-voie-verte-bollwiller',
  'capture-m2a-passerelle-didenheim',
  // Captures Hyper U (preuves.js)
  'capture-hu-2022-06-mangez-local',
  'capture-hu-2024-06-producteurs-viande',
  'capture-hu-2023-09-foire-aux-vins',
];

// Une photo partagee par deux entrees de realisations.js : un seul titre ici.
const TITLES = {
  'mockup-magazines-bureau': 'Magazines « m2A Terre de champions » et Guide des mobilités employeurs',
};

const fileName = (src) => src.split('/').pop().replace(/\.webp$/, '');

// Catalogue : realisations, puis pieces decrites en ligne dans preuves.js. La
// premiere entree d'un fichier l'emporte (les magazines sont en double).
const catalogue = new Map();
[...realisations, ...competences.flatMap((competence) => competence.items).filter((item) => item.src)].forEach(
  (piece) => {
    const name = fileName(piece.src);
    if (!catalogue.has(name)) catalogue.set(name, piece);
  },
);

export const tasEyebrow = 'Tout le reste';
export const tasTitle = 'En vrac';
export const tasLeadPointer = 'Les mêmes réalisations, sans le classement. Attrapez, lancez, fouillez.';
export const tasLeadTouch = 'Les mêmes réalisations, sans le classement. Balayez pour fouiller.';

export const tasPieces = PIECES.map((name) => {
  const piece = catalogue.get(name);
  if (!piece) throw new Error(`Pièce du tas introuvable : ${name}`);
  return { ...piece, id: name, title: TITLES[name] ?? piece.title };
});
