// api.js : le point d'accès unique du front vers l'API du back-end.
// Toutes les pages passent par ici : si l'adresse de l'API change, on la change à un seul endroit.

// L'adresse de l'API vient du fichier .env (VITE_API_URL). "??" donne une valeur de secours.
const URL_API = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";

// appelerApi : envoie une demande à l'API et renvoie la réponse en JSON.
// Entrées : "chemin" (par exemple '/annonces') et "options" (méthode, corps...).
// Sortie : les données de la réponse, ou une erreur avec un message lisible en français.
export async function appelerApi(chemin, options = {}) {
  let reponse;
  try {
    reponse = await fetch(URL_API + chemin, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    // fetch échoue seulement si le serveur est éteint ou si la connexion est coupée
    throw new Error(
      "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    );
  }

  // Le code 204 veut dire "réussi, mais rien à renvoyer"
  const donnees =
    reponse.status === 204 ? null : await reponse.json().catch(() => null);

  // reponse.ok est faux pour les codes 400, 401, 403, 404, 500...
  if (!reponse.ok) {
    throw new Error(
      donnees?.detail ?? "Une erreur est survenue. Réessayez plus tard.",
    );
  }
  return donnees;
}

// listerAnnonces : demande la liste des annonces (avec des filtres facultatifs).
// Exemple : listerAnnonces({ categorie: 'legumes', prix_max: 700 })
//           appelle /annonces?categorie=legumes&prix_max=700
export function listerAnnonces(parametres = {}) {
  // On garde seulement les filtres qui ont une valeur
  const utiles = Object.fromEntries(
    Object.entries(parametres).filter(
      ([, valeur]) => valeur !== "" && valeur != null,
    ),
  );
  const texte = new URLSearchParams(utiles).toString();
  return appelerApi("/annonces" + (texte ? "?" + texte : ""));
}
