// MarketplacePage.jsx : page du marché. Barre de recherche + catégories + liste d'annonces.
// Entrées : ce que l'utilisateur tape et le bouton de catégorie qu'il choisit.
// Sortie : la liste des annonces qui correspondent.
import { useState } from "react";
import { annoncesExemple } from "../data/annoncesExemple";
import { categories } from "../data/categories";
import AnnonceCard from "../components/AnnonceCard";

// Enlève les accents et met en minuscules : "Maïs" devient "mais".
// Ainsi, on trouve "Maïs" même si l'utilisateur tape "mais".
function normaliser(texte) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Style d'un bouton de catégorie : vert plein s'il est choisi, blanc sinon.
function styleBouton(actif) {
  return actif
    ? "bg-feuille text-white border-2 border-feuille"
    : "bg-white text-nuit border-2 border-sable";
}

export default function MarketplacePage() {
  // useState = une "boîte à mémoire". Quand sa valeur change, la page se redessine.
  const [recherche, setRecherche] = useState(""); // ce qui est écrit dans la barre
  const [categorie, setCategorie] = useState(""); // '' veut dire "toutes les catégories"

  // On garde seulement les annonces qui correspondent à la recherche ET à la catégorie.
  const resultats = annoncesExemple.filter((annonce) => {
    const motTrouve = normaliser(annonce.titre).includes(normaliser(recherche));
    const categorieOk =
      categorie === "" || annonce.categorie.code === categorie;
    return motTrouve && categorieOk;
  });

  return (
    <section>
      <h1 className="font-titre text-4xl font-bold text-nuit">
        Le marché agricole
      </h1>
      <p className="mt-2 text-lg text-doux">Annonces d'exemple</p>

      {/* Barre de recherche : à chaque lettre tapée, on met à jour la mémoire "recherche" */}
      <input
        type="search"
        aria-label="Rechercher un produit"
        placeholder="Que cherchez-vous ? Maïs, tomates, poulets…"
        value={recherche}
        onChange={(evenement) => setRecherche(evenement.target.value)}
        className="mt-6 w-full min-h-12 rounded-xl border-2 border-sable bg-white px-4 text-lg focus:border-feuille focus:outline-none"
      />

      {/* Boutons de catégories : "flex-wrap" les fait passer à la ligne si l'écran est étroit */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategorie("")}
          aria-pressed={categorie === ""}
          className={`min-h-11 rounded-full px-4 text-base font-semibold ${styleBouton(categorie === "")}`}
        >
          Tout
        </button>
        {categories.map((cat) => (
          <button
            key={cat.code}
            type="button"
            onClick={() => setCategorie(cat.code)}
            aria-pressed={categorie === cat.code}
            className={`min-h-11 rounded-full px-4 text-base font-semibold ${styleBouton(categorie === cat.code)}`}
          >
            {cat.nom}
          </button>
        ))}
      </div>

      {/* Nombre de résultats */}
      <p className="mt-6 text-base text-doux">
        {resultats.length} {resultats.length > 1 ? "annonces" : "annonce"}
      </p>

      {/* S'il n'y a aucun résultat, on affiche un message. Sinon, la grille des cartes. */}
      {resultats.length === 0 ? (
        <p className="mt-6 text-lg text-nuit">
          Aucune annonce ne correspond à votre recherche.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {resultats.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))}
        </div>
      )}
    </section>
  );
}
