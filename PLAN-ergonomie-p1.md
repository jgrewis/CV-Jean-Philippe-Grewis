# Plan — Corrections P1 de l'audit ergonomie du 01/12/2026

Source : `AUDIT-2026-12-01-ergonomie.md` (problèmes 1 à 6). Branche : `ergonomie-p1`, partie de `main` à jour (`bf1614c`).

## 1. Résumé des demandes

1. La barre allume toujours la bonne pastille, du haut de la page au contact.
2. Le parcours est d'un seul tenant : m2A, GR Stratégie, Hyper U, U Centrale Est à la suite, avant l'étude de cas et les preuves.
3. Les 4 bandeaux pleine largeur (624 px chacun) disparaissent au profit d'un repère visuel compact de l'entreprise.
4. Les visuels du Challenge Vélo ne sont montrés qu'une fois (doublon étude de cas / onglet « Campagnes 360° »).
5. Le mobile a une navigation : ancres de section en haut, barre basse Appeler / E-mail / CV.
6. Les pastilles de la barre ne se superposent plus au texte qui passe dessous.

## 2. Évaluation

| # | Nature | Ampleur | Risque |
|---|---|---|---|
| 1 | Correctif | `Bar.js` | Faible |
| 2 | Structure | `Page.js` (ordre des sections, bandeau défilant à replacer) | Moyen : revient sur la décision du 15/11 « récit m2A groupé en tête » ; teintes alternées du fond à recaler |
| 3 | Design + contenu | `Parcours.js`, `sections.css` | Moyen : pas de fichiers de logos dans le projet (voir question 1) |
| 4 | Contenu | `preuves.js`, `etude-de-cas.js` | Faible : le stickage Vélocité n'existe que dans l'onglet, il doit être conservé |
| 5 | Design + fonction | `Bar.js`, `page.css`, données `cv.js` (lecture seule) | Moyen : la barre basse ne doit masquer ni le pied de page ni le lien d'évitement |
| 6 | Design | `page.css`, `tokens.css` | Faible : la note du 15/11 voulait des pastilles sans bandeau ; on garde les pastilles, on ajoute un voile fondu |

## 3. Hors périmètre

- Grille 8/4 avec colonne collante par expérience (audit P2 n° 8).
- Onglets Preuves collants, ancres par compétence, chiffre phare dans les onglets (P2 n° 9 et 10).
- Hiérarchie typographique, compétences sur deux colonnes, intitulé unifié, intro, contact (P2 et P3).
- PDF : non régénéré (le contenu ne change pas).
- Mise en ligne : rien n'est commité ni poussé sans ton accord ; la fusion dans `main` (qui déclenche le déploiement) reste ta décision.

## 4. Décisions et arbitrages

Prises seul :
- Scroll-spy : 4 ancres (Parcours, Preuves, Compétences, Contact). L'étude de cas allume « Preuves ». Le hero n'allume rien. Toutes les sections observées.
- Bandeau défilant (Marquee) : replacé avant Compétences (il était avant « Autres expériences », section supprimée).
- Teintes du fond : alternance recalée sur le nouvel ordre.
- Mobile (< 64em) : en haut, monogramme + 3 ancres compactes ; en bas, barre fixe Appeler / E-mail / CV (PDF). Contact et CV quittent le haut sur mobile (ils sont dans la barre basse). Bureau inchangé, plus l'ancre Contact.
- Voile de barre : bande pleine largeur, fond papier translucide avec flou, fondu vers le bas ; repli opaque sans `backdrop-filter`.
- Exécution : toutes les tâches font quelques dizaines de lignes dans des fichiers liés ; je les fais moi-même (règle 4 de la délégation), sans sous-agent.

À trancher par toi (voir questions) :
- Q1. Repère visuel des entreprises sans fichiers de logo.
- Q2. Sort de l'onglet « Campagnes 360° ».

## 5. Points de risque

- Ordre de tabulation : la barre basse mobile vient après le contenu dans le DOM, pour que le lien d'évitement reste le premier élément.
- La barre basse masque le bas de page : marge basse ajoutée au pied de page sur mobile.
- Ancres : la barre haute ne doit pas masquer le titre de la section ciblée (`scroll-margin-top`).
- Images de bandeaux : fichiers gardés dans `public/assets`, seulement leur affichage change (réversible).
- Repli : tout est sur la branche `ergonomie-p1`, `main` en ligne n'est pas touché.

## 6. Approche technique

Tranche A (barre) : `Bar.js` (ancres, scroll-spy, barre basse), `page.css` (voile, mobile, barre basse).
Tranche B (structure) : `Page.js` (ordre, Marquee), `Parcours.js` + `sections.css` (repère compact au lieu du bandeau).
Tranche C (doublon) : `preuves.js`, `etude-de-cas.js`.
Recette navigateur après chaque tranche.

## 7. Plan de délégation

| # | Tâche | Fichiers | Modèle | Raison | Dépend de |
|---|---|---|---|---|---|
| T1 | Scroll-spy, ancres, barre basse, voile | `Bar.js`, `page.css` | moi | Petites modifications liées, plus rapide que de briefer | — |
| T2 | Parcours unifié, repère compact | `Page.js`, `Parcours.js`, `sections.css` | moi | Idem | Q1 |
| T3 | Doublon Campagnes 360° | `preuves.js`, `etude-de-cas.js` | moi | Quelques lignes de données | Q2 |
| T4 | Recette navigateur | — | moi | La recette ne se délègue pas | T1-T3 |

## 8. Checklist

Arbitrages du 01/12 : Q1 vignette recadrée dans l'image existante ; Q2 onglet « Campagnes 360° » retiré, stickage Vélocité ajouté à l'étude de cas.

- [x] À 1440 px, la pastille allumée suit la section au milieu de l'écran : hero → aucune, parcours → Parcours, étude de cas et preuves → Preuves, compétences → Compétences, contact → Contact (relevé à 9 positions).
- [x] Les 4 expériences se suivent (m2A, GR Stratégie, Hyper U, U Centrale Est) ; « Autres expériences » n'existe plus.
- [x] Aucune image de plus de 300 px de haut dans le parcours (0 relevée) ; vignettes de 64 px.
- [x] Aucun visuel en double sur la page (comptage des `src`) ; stickage Vélocité visible dans l'étude de cas.
- [x] À 375 px : Parcours / Preuves / Compétences tiennent en haut (bord droit à 363 px), barre Appeler (`tel:+33785465497`) / E-mail (`mailto:`) / CV (PDF) en bas, pas de défilement horizontal.
- [x] La barre basse ne masque pas le pied de page (dernier contenu à 720 px, barre à 751 px).
- [x] Le texte qui passe sous la barre est flouté (capture à 1440 px sur le titre de l'étude de cas).
- [x] Clic sur « Preuves » à 375 px : titre à 207 px, barre à 64 px, pastille Preuves allumée.
- [x] Cibles de 44 px ; lien d'évitement premier élément focusable, puis monogramme, puis ancres ; barre basse après le pied de page dans le DOM.
- [ ] Mouvement réduit : non retesté (aucune animation ajoutée par ce lot).
- [x] Hauteur au bureau : 13 435 px → 11 289 px à hauteur d'écran égale (−2 150 px, −16 %). Hyper U : 7 687 px → 2 904 px.
- [x] Mobile (518 px) : parcours 4 952 → 3 493 px, Hyper U 7 610 → 2 840 px. **Mais page totale 14 336 → 15 701 px** : l'onglet ouvert par défaut est désormais « Événementiel », qui mesure 4 399 px à cette largeur (contre 1 236 px pour « Campagnes 360° »). À traiter avec les onglets (P2 n° 9).
- [x] Console sans erreur, aucune 404.
- [x] `vite build` passe. `npm run build` complet (génération PDF + Playwright) non lancé : le PDF ne dépend d'aucun fichier modifié.
- [x] Recette à 375, 768, 1440 px (et 518 pour la comparaison). 1280 non relevé séparément (même mise en page que 1440 au-delà de 64em).

Répartition réelle : tout fait par l'orchestrateur, aucun sous-agent (tâches de quelques dizaines de lignes, règle 4). Conforme au plan.
