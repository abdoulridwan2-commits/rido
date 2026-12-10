// telephone.js : petites fonctions pour les numéros de téléphone.
// Elles sont utilisées par l'inscription ET par la connexion.

// Enlève les espaces, points et tirets d'un numéro : "90 12-34.56" devient "90123456".
export function nettoyerTelephone(texte) {
  return texte.replace(/[\s.-]/g, "");
}

// Un numéro est valide s'il a 8 chiffres, avec ou sans "+228" devant.
// L'expression ^(\+228)?\d{8}$ veut dire : début, "+228" facultatif, 8 chiffres, fin.
export function telephoneValide(texte) {
  return /^(\+228)?\d{8}$/.test(nettoyerTelephone(texte));
}

// Met le numéro au format international attendu par l'API : "+228" + 8 chiffres.
export function formaterTelephone(texte) {
  return "+228" + nettoyerTelephone(texte).replace(/^\+228/, "");
}
