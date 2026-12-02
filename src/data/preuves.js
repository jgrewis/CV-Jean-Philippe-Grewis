// Preuves par competence (lot 2, 01/12/2026) : la section #realisations remplace la
// galerie par support et la liste d'operations du Parcours (arbitrages de JP
// du 01/12). Source unique de l'ordre et du classement des preuves.
//
// Regles fixees par JP :
//   - uniquement des pieces publiees par m2A ou Hyper U, aucun document interne
//     (scenarios, briefs, plans de com) ;
//   - uniquement sa periode : m2A d'octobre 2024 a juillet 2026, Hyper U de
//     2016 a septembre 2024 ;
//   - captures de reseaux : visages d'enfants floutes, elus nets, barre
//     « Commenter en tant que » coupee.
//
// Les pieces deja publiees viennent de data/realisations.js (catalogue, aussi
// lu par l'etude de cas) : on les reference ici par nom de fichier sans
// extension (`piece`). Les nouvelles pieces (captures, videos) sont decrites
// en ligne. Chaque piece n'apparait que dans une competence.
// `role` : seulement s'il a ete confirme par JP ; sinon la competence porte le
// role dans son intro.
// Liste d'operations : data/evenementiel.js, sans celles deja montrees en capture.

const FB_HYPER_U = 'https://www.facebook.com/hyperusierentz';
const GOOGLE_HYPER_U = 'https://share.google/Ecarm1GZeyVA9GymW';

function video(id, file, title, extra = {}) {
  return {
    videoId: id,
    src: `assets/preuves/${file}.webp`,
    width: 1280,
    height: 720,
    title,
    copyright: 'Production : m2A TV · © m2A',
    ...extra,
  };
}

function capture(file, width, height, extra) {
  return { src: `assets/preuves/${file}.webp`, width, height, kind: 'capture', ...extra };
}

export const preuvesIntro =
  'Pour chaque compétence, ce que j’ai fait et les supports publiés qui le prouvent. Supports m2A : brief et direction par moi, graphisme par l’équipe m2A, © m2A.';

// Operations montrees en capture : retirees de la liste courte (meme operation).
export const operationsShownAsCapture = [
  'Groupe scolaire et périscolaire Simone Veil, Mulhouse',
  'Multi-Accueil « La Grande Ourse », Illzach',
  'Périscolaire Lyautey, Riedisheim',
  'Voie verte Bollwiller – Feldkirch et extension du parking de la gare SNCF',
  'Passerelle André Erbland, Brunstatt-Didenheim',
];

// La competence « Campagnes 360° » n'a plus d'onglet (01/12) : ses quatre
// pieces sont celles de l'etude de cas Challenge Velo, juste au-dessus.
export const competences = [
  {
    // Fusion du 02/12/2026 (choix de JP) : l'ancien onglet « Web et reseaux »
    // n'avait que deux visuels, alors que les posts qui racontent les
    // operations sont les siens. Chiffres : blocs Valide JP de la Bibliotheque CV.
    id: 'evenementiel',
    label: 'Événementiel et réseaux',
    intro:
      'Inaugurations, événements et lancements conduits chez m2A, et les posts qui les ont racontés : j’écrivais les posts des réseaux sociaux et les validais avec la community manager ; je rédigeais aussi les pages web et choisissais leurs images.',
    facts: [
      'Production et publication de posts pour la page m2A (plus de 200 000 personnes).',
      'Pilotage de la communication du covoiturage domicile-travail : près de 1 900 trajets sur BlaBlaCar Daily en mars 2025, un record pour le territoire, et plus de 16 000 personnes inscrites sur l’application.',
    ],
    items: [
      capture('capture-m2a-simone-veil', 701, 881, {
        date: '22 mars 2025',
        title: 'Inauguration du périscolaire Simone Veil, Mulhouse',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration du site périscolaire Simone Veil : texte et photos des élus et des élèves, visages des enfants floutés.',
        href: 'https://www.m2a.fr/wp-content/uploads/2025/03/Ville-de-Mulhouse-CP-Inauguration-du-groupe-scolaire-Simone-Veil.pdf',
        hrefLabel: 'Communiqué · © m2A',
      }),
      capture('capture-m2a-claire-roman', 701, 881, {
        date: '5 avril 2025',
        title: 'Inauguration du périscolaire Claire Roman, Mulhouse',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration du site périscolaire Claire Roman : coupé de ruban et discours, visages des enfants floutés.',
      }),
      capture('capture-m2a-grande-ourse', 701, 881, {
        date: '26 avril 2025',
        title: 'Inauguration du multi-accueil La Grande Ourse, Illzach',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration du multi-accueil La Grande Ourse : coupé de ruban devant le bâtiment, visages des enfants floutés.',
        href: 'https://www.m2a.fr/wp-content/uploads/2025/04/DP-m2A-Inauguration-du-Multi-Accueil-La-Grande-Ourse-a-Illzach.pdf',
        hrefLabel: 'Dossier de presse · © m2A',
      }),
      capture('capture-m2a-biogaz-solea', 700, 881, {
        date: '14 mai 2025',
        title: 'Station biogaz des bus Soléa',
        alt: 'Capture de la publication Facebook de m2A sur l’installation de la station de ravitaillement des bus au biogaz Soléa : élus en casque de chantier et équipement livré.',
      }),
      capture('capture-m2a-lyautey', 701, 881, {
        date: '25 juin 2025',
        title: 'Inauguration du périscolaire Lyautey, Riedisheim',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration du site périscolaire Lyautey : élus, familles et façade en bois, visages des enfants floutés.',
        href: 'https://www.m2a.fr/wp-content/uploads/2025/06/DP-m2A-Inauguration-du-periscolaire-Lyautey-a-Riedisheim.pdf',
        hrefLabel: 'Dossier de presse · © m2A',
      }),
      capture('capture-m2a-voie-verte-bollwiller', 700, 881, {
        date: '5 juillet 2025',
        title: 'Inauguration de la voie verte Bollwiller – Feldkirch',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration de la voie verte entre Bollwiller et Feldkirch : élus à vélo devant le ruban tricolore.',
        href: 'https://www.m2a.fr/wp-content/uploads/2025/07/DP-m2A-Inauguration-de-la-voie-verte-reliant-Bollwiller-et-Feldkirch-et-de-lextention-du-parking-de-la-gare-SNCF-de-Bollwiller.pdf',
        hrefLabel: 'Dossier de presse · © m2A',
      }),
      capture('capture-m2a-cyclable-franklin-briand', 700, 881, {
        date: '12 décembre 2025',
        title: 'Inauguration des aménagements cyclables Franklin – Briand, Mulhouse',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration des aménagements cyclables de la rue Franklin et de l’avenue Aristide Briand, de nuit, sous les illuminations.',
      }),
      capture('capture-m2a-passerelle-didenheim', 701, 881, {
        date: '8 février 2026',
        title: 'Inauguration de la passerelle de Brunstatt-Didenheim',
        alt: 'Capture de la publication Facebook de m2A sur l’inauguration de la passerelle André Erbland : un cycliste sur la passerelle et les élus au micro.',
        href: 'https://www.m2a.fr/wp-content/uploads/2026/02/DP-m2A-Inauguration-de-la-passerelle-Andre-Erbland-a-Brunstatt-Didenheim.pdf',
        hrefLabel: 'Dossier de presse · © m2A',
      }),
      { piece: 'web-instagram-covoiturage' },
      { piece: 'web-post-baigneurs-ouvrez-l-oeil' },
    ],
    // Liste courte des autres operations (data/evenementiel.js).
    operations: true,
  },
  {
    id: 'video',
    label: 'Vidéo',
    intro:
      'Des vidéos publiées sur m2A TV : sujet, scénario et pilotage du vidéaste jusqu’à la validation du montage.',
    items: [
      { piece: 'video-accompagnement-performance-sportive' },
      video('_RwWOTtxwZA', 'video-challenge-velo-2026', 'Vidéo « Challenge Vélo m2A, c’est parti ! »', {
        date: '2026',
        context: 'Lancement de l’édition 2026 du Challenge Vélo.',
        alt: 'Image de la vidéo m2A TV : une femme tenant son casque à côté d’un vélo, titre « Challenge Vélo m2A, c’est parti ! ».',
      }),
      video('tMsGgM9zhN8', 'video-vma-championnes', 'Vidéo « Volley Mulhouse Alsace, Championnes de France ! »', {
        date: 'Mai 2026',
        context: 'Le titre de championnes de France du VMA, publié juste après la finale.',
        alt: 'Image de la vidéo m2A TV : les joueuses du Volley Mulhouse Alsace soulèvent le trophée de championnes de France.',
      }),
      video('3xewpj_F4yY', 'video-yann-ehrlacher', 'Vidéo « Yann Ehrlacher, triple champion du monde WTCR »', {
        date: '2026',
        context: 'Portrait d’un pilote automobile de l’agglomération.',
        alt: 'Image de la vidéo m2A TV : Yann Ehrlacher, pilote automobile, en interview sur fond bleu, « Ma vitesse maximale : 318 km/h ».',
      }),
      video('-D105WHpjGU', 'video-surveillant-sauveteur', 'Vidéo « Devenir surveillant-sauveteur avec m2A »', {
        date: '2026',
        context: 'Recrutement des surveillants-sauveteurs (BNSSA) des piscines de l’agglomération.',
        alt: 'Image de la vidéo m2A TV : un jeune surveillant-sauveteur en débardeur rouge au bord d’une piscine.',
      }),
    ],
  },
  {
    id: 'edition',
    label: 'Édition et signalétique',
    intro:
      'Magazines, guides, affiches, bâches et habillages : brief, textes, direction de la graphiste, suivi d’impression et de pose.',
    items: [
      { piece: 'mockup-magazines-bureau' },
      { piece: 'affichage-bache-cryotherapie' },
      { piece: 'print-affiche-baigneurs-ouvrez-l-oeil' },
      { piece: 'signaletique-habillage-bravo-a-nos-clubs' },
      { piece: 'situation-bus-solea-plan-climat' },
      { piece: 'situation-facade-csra' },
      { piece: 'print-fiche-rando-circuit-igeltal' },
      { piece: 'signaletique-baches-patinoire-m2a-le-mag' },
      { piece: 'print-diplome-olympiades-natation' },
      { piece: 'signaletique-drapeau-base-nautique' },
      { piece: 'signaletique-reglementation-baignade-reiningue' },
      { piece: 'situation-haut-de-porte-evenements-sportifs' },
    ],
  },
  {
    id: 'hyper-u',
    label: 'Commerce local, Hyper U',
    intro:
      'Chez Hyper U Sierentz et Super U Huningue, je gérais seul toute la communication, de 2016 à 2024.',
    facts: [
      'Plus de 10 000 abonnés cumulés sur Facebook et Instagram.',
      'Réseaux sociaux animés au quotidien ; fiche Google du magasin tenue à jour et réponses aux avis clients.',
      'Affiches magasin, affichage 4 × 3 m des producteurs locaux sur le parking, écrans dynamiques en magasin.',
      'Reportages photo chez les producteurs et vidéos réalisées de A à Z.',
      'Événements commerciaux, comme la foire aux vins ; pilotage des prestataires d’impression et de distribution des catalogues.',
      'Délégué à la protection des données : mise en place des premiers processus RGPD.',
    ],
    links: [
      { label: 'Page Facebook Hyper U Sierentz', url: FB_HYPER_U },
      { label: 'Fiche Google Hyper U Sierentz', url: GOOGLE_HYPER_U },
    ],
    items: [
      capture('capture-hu-2022-06-mangez-local', 706, 879, {
        date: '10 juin 2022',
        title: '« Mangez local » : l’agneau de la Ferme du Petit Bonheur',
        context: 'Partenariat entre les bouchers du magasin et une ferme de Rixheim, à 11 km.',
        alt: 'Capture de la publication Facebook d’Hyper U Sierentz : visuel « Mangez local, l’agneau de la ferme du Petit Bonheur, Rixheim, 11 km » et photos des barquettes en rayon.',
        href: FB_HYPER_U,
        hrefLabel: 'Page Facebook',
      }),
      capture('capture-hu-2024-06-producteurs-viande', 706, 734, {
        date: '8 juin 2024',
        title: 'Les producteurs locaux de viande en magasin',
        context: 'Les éleveurs de la région réunis au rayon boucherie : 63 réactions et 27 partages.',
        alt: 'Capture de la publication Facebook d’Hyper U Sierentz : six producteurs locaux posent en magasin avec leurs barquettes de viande.',
        href: FB_HYPER_U,
        hrefLabel: 'Page Facebook',
      }),
      capture('capture-hu-2023-09-foire-aux-vins', 706, 847, {
        date: '22 septembre 2023',
        title: 'La foire aux vins',
        context: 'Mise en avant de l’événement commercial et du coup de cœur du caviste : 51 réactions.',
        alt: 'Capture de la publication Facebook d’Hyper U Sierentz : allées de la foire aux vins, îlots de caisses de vin et le caviste avec son coup de cœur.',
        href: FB_HYPER_U,
        hrefLabel: 'Page Facebook',
      }),
      capture('capture-hu-2023-06-producteurs-locaux', 769, 571, {
        date: '16 juin 2023',
        title: 'Mise à l’honneur des producteurs locaux',
        alt: 'Capture de la publication Facebook d’Hyper U Sierentz : un boucher présente une pièce de bœuf devant le rayon, et un gros plan sur la viande.',
        href: FB_HYPER_U,
        hrefLabel: 'Page Facebook',
      }),
      capture('capture-hu-2018-11-noel-video', 1204, 985, {
        date: '13 novembre 2018',
        title: 'Vidéo « La décoration de Noël est arrivée »',
        context: 'Vidéo réalisée de A à Z : 50 réactions, 26 commentaires et 16 partages. Deux autres vidéos de Noël suivront en 2022.',
        alt: 'Capture de la publication vidéo Facebook d’Hyper U Sierentz : le rayon décoration de Noël filmé en grand angle, titre « La décoration de Noël est arrivée ».',
        href: FB_HYPER_U,
        hrefLabel: 'Page Facebook',
      }),
    ],
  },
];
