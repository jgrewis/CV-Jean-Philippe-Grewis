// Lien tel: au format international, partage par le pied de page et la barre
// basse mobile (un seul endroit pour la regle de conversion).
const NATIONAL_LENGTH = 10; // numero francais : 10 chiffres commencant par 0
const COUNTRY_CODE = '+33';

export function toTelHref(phone) {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === NATIONAL_LENGTH && digits.startsWith('0')) return `tel:${COUNTRY_CODE}${digits.slice(1)}`;
  return `tel:${digits}`;
}
