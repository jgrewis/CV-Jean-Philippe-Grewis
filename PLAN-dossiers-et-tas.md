# Plan : dossiers à images et tas de réalisations

Branche : `claude/gallant-fermat-ehdhuw`. Plan du 02/12/2026.

Sources : idées « Images Badge » et « Draggable Card » (Aceternity UI), analysées et adoptées par JP le 02/12. Rien n'est copié : tout est réécrit en JavaScript et CSS simples, comme le reste du site, sans aucune dépendance.

## 1. Résumé des demandes

1. **Dossier à images sur les onglets de Réalisations.**
   - Chaque onglet porte une petite icône de dossier d'où dépassent trois miniatures de ses vraies réalisations.
   - Au survol, le rabat bascule et les miniatures sortent en éventail.
   - L'onglet sélectionné a son dossier ouvert en permanence : sans souris (mobile, tablette), on voit donc toujours un dossier ouvert.
2. **Nouvelle section « En vrac » juste avant le contact** : un tas de réalisations en désordre, façon Polaroid, dans lequel on fouille.
   - Sur ordinateur, on attrape une carte et on la lance : elle glisse avec de l'élan, s'incline et passe au-dessus des autres.
   - Un simple clic, sans déplacement, ouvre la pièce en grand.
   - Un bouton « Remettre en tas » rassemble et remélange les cartes.
   - Sur mobile, les cartes forment une pile : on balaie la carte du dessus sur le côté pour voir la suivante, et le défilement vertical de la page reste libre.
3. **Images allégées** pour les miniatures et le tas, chargées seulement à l'approche de la section.
4. **Mouvement réduit** : tout est coupé ou figé pour les visiteurs qui ont désactivé les animations.

## 2. Hors périmètre

- **MacBook au défilement** : pas encore noté par JP.
- **Carte 3D au survol** : notée « moyenne ».
- **Changements de style** (OFF+BRAND, Apple) : mis en attente par JP.
- **Contenu** : aucun texte ni aucune pièce n'est ajouté. Le tas réutilise uniquement des pièces déjà validées et publiées sur le site.

## 3. Décisions et arbitrages

### Décisions prises seul

- **Code** : deux modules, `src/components/FolderBadge.js` (le dossier) et `src/components/sections/Tas.js` (la section), plus `src/utils/fling.js` (la physique du lancer).
- **Styles** : deux feuilles, `src/styles/folder.css` et `src/styles/tas.css`, uniquement avec les tokens existants.
- **Couleur du dossier** : encre et fond du site à la place du jaune ambre de la source. Sur l'onglet actif, le dossier est en papier sur encre.
- **Miniatures du dossier** : les trois premières pièces de chaque compétence, dans l'ordre déjà fixé dans `preuves.js`. Décoratives : `aria-hidden`, l'intitulé de l'onglet suffit.
- **Ordre du tas** : aléatoire à chaque chargement et à chaque « Remettre en tas ». Inclinaison de ±8° au maximum.
- **Physique du lancer** :
  - l'élan est calculé à partir de la vitesse du pointeur au lâcher, avec un frottement ;
  - la carte reste dans les limites de la section, et rebondit sur les bords au lieu de sortir.
  - Contrairement à la source, l'élan est réellement appliqué.
- **Seuil clic ou glissé** : 6 pixels. En dessous, c'est un clic qui ouvre la pièce ; au-dessus, c'est un déplacement.
- **Hauteur de la zone** : environ 70 % de la hauteur de l'écran sur ordinateur.
- **Clavier** : chaque carte est un bouton qui ouvre la pièce en grand. Le lancer reste réservé à la souris et au doigt : c'est un jeu, pas une information.
- **Impression** : la section « En vrac » est masquée. Les mêmes pièces sont déjà imprimées dans Réalisations.

### Arbitrages tranchés par JP (02/12)

A1 : copies allégées. A2 : petite visionneuse. A3 : les 28 pièces proposées. A4 : titre validé tel quel.

**A1. Images allégées contre la règle « pas de recompression » du 29/10.**
- **Ce qui est en jeu** : le 29/10, tu as décidé de ne pas recompresser les images. Or 30 cartes en images d'origine, c'est environ 4 à 5 Mo, lourd sur mobile. Et pour des miniatures de 48 pixels, c'est disproportionné.
- **Options** :
  - (a) Créer des copies allégées (environ 600 pixels pour le tas, 96 pixels pour le dossier), uniquement pour ces deux usages. Les originaux restent intacts et toujours utilisés partout ailleurs, y compris dans la vue agrandie.
  - (b) Utiliser les originaux partout, en chargement différé.
- **Recommandation** : (a). La qualité de tes visuels ne baisse nulle part où on les regarde vraiment. Le tas pèse environ 1,5 Mo au lieu de 5.

**A2. « Vue agrandie ».**
- **Ce qui est en jeu** : le site n'a pas de visionneuse. Aujourd'hui, une capture cliquée ouvre simplement le fichier image dans l'onglet, et les autres visuels ne s'agrandissent pas.
- **Options** :
  - (a) Créer une petite visionneuse (fenêtre native du navigateur) : la pièce en grand, son titre et ton rôle, une croix, fermeture par Échap ou par clic à côté. Pour une vidéo, le lecteur YouTube s'ouvre dedans.
  - (b) Ouvrir le fichier image dans l'onglet, comme les captures aujourd'hui.
- **Recommandation** : (a). Sur le tas, les cartes n'ont qu'un titre court : la visionneuse redonne le contexte (date, rôle). Elle reste réservée au tas, on ne touche pas aux captures de la section Réalisations.

**A3. Contenu du tas (28 pièces).**
- **Ce qui est en jeu** : quelles pièces entrent dans le tas.
- **Proposition** :
  - les 18 visuels uniques de `realisations.js` (les deux magazines partagent la même photo, comptée une fois) ;
  - les 4 vidéos m2A TV (affiches) ;
  - 3 captures m2A (Simone Veil, voie verte Bollwiller, passerelle Didenheim) ;
  - 3 captures Hyper U (mangez local, producteurs de viande, foire aux vins).
- **Non retenus** : les photos de lieux de `evenementiel.js`, qui montrent des lieux sans aucun travail de ta part visible.

**A4. Titre de la section.**
- **Proposition** : surtitre « Tout le reste », titre « En vrac ».
- **Phrase d'accroche** : « Les mêmes réalisations, sans le classement. Attrapez, lancez, fouillez. » (sur mobile : « Balayez pour fouiller. »).

## 4. Points de risque

| Risque | Parade |
|---|---|
| Le tas bloque le défilement sur mobile | Le glisser est horizontal uniquement sur mobile (`touch-action: pan-y`) : le doigt qui monte ou descend fait défiler la page. |
| Le clic d'ouverture se déclenche en fin de lancer | Seuil de 6 pixels, et le clic qui suit un déplacement est annulé. |
| Les cartes finissent toutes au bord | Rebond sur les bords, plus le bouton « Remettre en tas ». |
| Le site s'alourdit | Images allégées (A1) chargées seulement à l'approche de la section ; la boucle d'animation ne tourne que pendant un mouvement. |
| Le dossier casse la ligne des onglets | Icône de 32 × 24 pixels, qui ne grandit pas la hauteur de l'onglet (44 pixels) ; les miniatures sortent par-dessus sans décaler la mise en page. |
| La Content Security Policy bloque quelque chose | Tout est servi par le site lui-même ; le lecteur YouTube est déjà autorisé. |
| Le redimensionnement de la fenêtre laisse des cartes hors cadre | À chaque redimensionnement, les cartes sont ramenées dans les limites de la zone. |
| Une régression sur les onglets existants | Le clavier (flèches, Début, Fin) et les attributs ARIA restent inchangés ; le dossier est ajouté à l'intérieur du bouton existant. |

**Réversibilité** : deux modules et deux feuilles de style ajoutés, deux appels de montage. On revient en arrière en retirant une ligne dans `Page.js` et une dans `Preuves.js`.

## 5. Approche technique

### Tranche 1 : dossier à images

- `scripts/miniatures.sh` : génère les copies allégées dans `public/assets/mini/`, avec ImageMagick, une seule fois. Les fichiers générés sont versionnés, le build n'en dépend pas.
- `FolderBadge.js` : `createFolderBadge(images)` renvoie le `<span>` décoratif.
- Appel dans `createTab` de `Preuves.js`.
- `folder.css` : l'éventail se déclenche sur `:hover`, `:focus-visible` et `[aria-selected='true']`. Le rebond est rendu par une courbe CSS de type ressort.

### Tranche 2 : squelette du tas

- `data/tas.js` : la liste des 28 pièces, qui référence `realisations.js` et `preuves.js` sans dupliquer de données.
- `Tas.js` : la section, les cartes posées en désordre, le bouton « Remettre en tas », la visionneuse (A2).
- Montage dans `Page.js`, entre `#competences` et `#contact`.

### Tranche 3 : glisser et lancer (ordinateur)

- `fling.js` : événements de pointeur, élan, frottement, rebond, inclinaison et reflet.

### Tranche 4 : pile sur mobile et mouvement réduit

- Sous 48em ou sans souris (`(hover: none)`) : mode pile, balayage horizontal.
- `prefers-reduced-motion` : cartes posées, sans élan ni inclinaison, mais toujours déplaçables et cliquables.

### Tranche 5 : recette

Vérification complète, détaillée au §6.

## 6. Checklist

### Dossier

- [x] Chaque onglet affiche un dossier avec trois miniatures de sa compétence.
- [x] Le survol et le focus clavier ouvrent l'éventail ; l'onglet actif a le sien ouvert.
- [x] La hauteur des onglets est inchangée (44 pixels) et la ligne ne se décale pas.
- [x] Le clavier des onglets (flèches, Début, Fin) fonctionne comme avant.
- [x] Les miniatures sont masquées aux lecteurs d'écran.

### Tas

- [x] La section « En vrac » se trouve entre Compétences et Contact, avec ses 29 cartes (voir la note de recette).
- [x] Sur ordinateur : une carte attrapée passe au-dessus des autres, se lance avec de l'élan, rebondit sur les bords et ne sort jamais de la zone.
- [x] Un clic sans déplacement ouvre la visionneuse ; un déplacement ne l'ouvre jamais.
- [x] La visionneuse se ferme par la croix, Échap et un clic à côté, et le focus revient sur la carte d'origine.
- [x] Une vidéo se lit dans la visionneuse.
- [x] « Remettre en tas » remélange les cartes.
- [x] Mobile (375 pixels) : la pile se balaie et le défilement vertical reste libre quand le doigt est posé sur une carte.
- [x] Clavier : chaque carte peut recevoir le focus et s'ouvre avec Entrée.

### Référentiel

- [x] Espacements sur la grille 8 pt, uniquement avec les tokens existants.
- [x] Cibles tactiles d'au moins 44 pixels (bouton, croix, cartes).
- [x] Contraste d'au moins 4,5:1 sur les légendes.
- [x] Focus visible partout.
- [x] `prefers-reduced-motion` respecté (dossier et tas).
- [x] Aucune dépendance ajoutée ; sécurité : pas d'`innerHTML` avec des données.
- [x] Images dimensionnées (`width` et `height`), en chargement différé ; poids du tas d'environ 1,5 Mo au plus.

### Vérification humaine

- [x] Rendu à 375, 768, 1280 et 1920 pixels : aucun débordement et aucun défilement horizontal.
- [x] Zoom à 200 % utilisable.
- [x] Aucune erreur dans la console et aucune ressource introuvable (404).
- [x] `npm run build` passe.
- [x] Impression : la section « En vrac » est masquée et Réalisations s'imprime toujours en entier.

## 7. Recette du 02/12/2026

- **Nombre de cartes : 29, pas 28.** `realisations.js` compte 19 fichiers uniques, dont une vidéo, et non 18. Le périmètre validé par JP (toutes les réalisations, les 4 vidéos m2A TV, 3 + 3 captures) donne bien 29 pièces.
- **Navigateur** : Chromium (Playwright) à 320, 375 (iPhone 13), 768, 1280 et 1920 pixels, plus une passe en mouvement réduit et une en impression. Aucune erreur dans la console, aucune ressource en 404, aucun défilement horizontal.
- **Dossier** :
  - les onglets gardent leur hauteur de 44 pixels ;
  - le clavier (flèches, Fin) fonctionne toujours ;
  - les feuilles du premier onglet restent dans l'écran à toutes les largeurs testées. Correction en cours de recette : éventail décalé d'un demi-écart, et resserré sous 30em.
- **Tas sur ordinateur** :
  - un lancer déplace la carte d'environ 370 pixels et la laisse dans la zone ;
  - aucune ouverture après un déplacement ;
  - un clic ouvre la visionneuse, Échap la ferme, et le focus revient sur la carte ;
  - la vidéo se lit dans la visionneuse et s'arrête à la fermeture ;
  - un clic sur le voile ferme la visionneuse.
- **Tas sur mobile** (événements tactiles réels) :
  - un balayage horizontal passe la carte du dessus sous la pile ;
  - un glissé vertical sur une carte fait défiler la page (185 pixels) sans toucher la pile ;
  - un appui ouvre la visionneuse.
  - Correction en cours de recette : ombre forte réservée à la carte du dessus, pour éviter un halo sombre.
- **Mouvement réduit** : aucun élan ni aucune inclinaison après un lâcher.
- **Impression** : la section « En vrac » et les dossiers sont masqués.
- **Poids** : les copies allégées du tas font 1,6 Mo pour les 47 fichiers générés (environ 1 Mo pour les 29 pièces utilisées). Celles du dossier font 192 Ko.
- **Non vérifié** :
  - Safari et Firefox réels ;
  - un lecteur d'écran réel (VoiceOver ou NVDA).
  - Dans la visionneuse, Tab ne boucle pas sur la croix : le focus sort vers le navigateur, mais la page reste inerte derrière (comportement natif de `<dialog>`).
