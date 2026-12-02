// Chemin de la copie allegee d'une image (scripts/miniatures.sh, arbitrage A1
// du 02/12/2026). `kind` : 'dossier' (96 x 64) ou 'tas' (600 px).
// 'assets/realisations/x.webp' -> 'assets/mini/tas/x.webp'
export function miniSrc(src, kind) {
  return `assets/mini/${kind}/${src.split('/').pop()}`;
}
