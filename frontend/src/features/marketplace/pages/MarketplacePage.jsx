// MarketplacePage.jsx : page du marché.
// Barre de recherche + catégories + panneau de filtres + tri + liste d'annonces.
// Entrées : tout ce que l'utilisateur tape, coche ou choisit.
// Sortie : la liste des annonces qui correspondent, dans l'ordre choisi.
import { useState } from "react";
import { annoncesExemple } from "../data/annoncesExemple";
import { categories } from "../data/categories";
import AnnonceCard from "../components/AnnonceCard";
import FiltresPanel from "../components/FiltresPanel";

// Enlève les accents et met en minuscules : "Maïs" devient "mais".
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

// Valeurs de départ des filtres (= aucun filtre actif)
const filtresInitiaux = {
  lieu: "",
  prixMin: "",
  prixMax: "",
  statut: "",
  types: [],
};

export default function MarketplacePage() {
  // Les "boîtes à mémoire" de la page
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState(""); // '' = toutes les catégories
  const [filtres, setFiltres] = useState(filtresInitiaux);
  const [tri, setTri] = useState("defaut"); // 'defaut', 'prix_asc' ou 'prix_desc'
  const [filtresOuverts, setFiltresOuverts] = useState(false); // panneau visible sur téléphone ?

  // 1) On garde les annonces qui respectent TOUS les critères.
  const filtrees = annoncesExemple.filter((annonce) => {
    const motOk = normaliser(annonce.titre).includes(normaliser(recherche));
    const categorieOk =
      categorie === "" || annonce.categorie.code === categorie;
    const lieuOk = normaliser(annonce.lieu).includes(normaliser(filtres.lieu));
    const prixMinOk =
      filtres.prixMin === "" || annonce.prix >= Number(filtres.prixMin);
    const prixMaxOk =
      filtres.prixMax === "" || annonce.prix <= Number(filtres.prixMax);
    const statutOk = filtres.statut === "" || annonce.statut === filtres.statut;
    const vendeurOk =
      filtres.types.length === 0 ||
      filtres.types.includes(annonce.vendeur.profil);
    return (
      motOk &&
      categorieOk &&
      lieuOk &&
      prixMinOk &&
      prixMaxOk &&
      statutOk &&
      vendeurOk
    );
  });

  // 2) On les range dans l'ordre choisi. "[...filtrees]" fait une copie avant de trier.
  const resultats = [...filtrees];
  if (tri === "prix_asc") resultats.sort((a, b) => a.prix - b.prix);
  if (tri === "prix_desc") resultats.sort((a, b) => b.prix - a.prix);

  // Nombre de filtres actifs (affiché sur le bouton "Filtres" du téléphone)
  const nbFiltres = [
    filtres.lieu !== "",
    filtres.prixMin !== "",
    filtres.prixMax !== "",
    filtres.statut !== "",
    filtres.types.length > 0,
  ].filter(Boolean).length;

  return (
    <section>
      <h1 className="font-titre text-4xl font-bold text-nuit">
        Le marché agricole
      </h1>
      <p className="mt-2 text-lg text-doux">Annonces d'exemple</p>

      {/* Barre de recherche */}
      <input
        type="search"
        aria-label="Rechercher un produit"
        placeholder="Que cherchez-vous ? Maïs, tomates, poulets…"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        className="mt-6 w-full min-h-12 rounded-xl border-2 border-sable bg-white px-4 text-lg focus:border-feuille focus:outline-none"
      />

      {/* Boutons de catégories */}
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

      {/* Mise en page : en colonne sur téléphone, en deux colonnes (filtres | liste) sur ordinateur */}
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Colonne des filtres (largeur fixe sur ordinateur) */}
        <aside className="lg:w-72 lg:shrink-0">
          {/* Bouton visible seulement sur téléphone (lg:hidden = caché sur grand écran) */}
          <button
            type="button"
            onClick={() => setFiltresOuverts(!filtresOuverts)}
            aria-expanded={filtresOuverts}
            className="min-h-12 w-full rounded-xl bg-feuille px-4 font-bold text-white lg:hidden"
          >
            Filtres{nbFiltres > 0 ? ` (${nbFiltres})` : ""}
          </button>

          {/* Le panneau : caché sur téléphone tant qu'on n'a pas cliqué, toujours visible sur ordinateur */}
          <div
            className={`${filtresOuverts ? "block" : "hidden"} mt-3 lg:mt-0 lg:block`}
          >
            <FiltresPanel
              filtres={filtres}
              setFiltres={setFiltres}
              onReinitialiser={() => setFiltres(filtresInitiaux)}
            />
          </div>
        </aside>

        {/* Colonne de la liste ("min-w-0" évite qu'elle déborde de l'écran) */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-base text-doux">
              {resultats.length} {resultats.length > 1 ? "annonces" : "annonce"}
            </p>
            <label className="flex items-center gap-2 text-base text-nuit">
              Trier
              <select
                value={tri}
                onChange={(e) => setTri(e.target.value)}
                className="min-h-11 rounded-xl border-2 border-sable bg-white px-3"
              >
                <option value="defaut">Par défaut</option>
                <option value="prix_asc">Prix croissant</option>
                <option value="prix_desc">Prix décroissant</option>
              </select>
            </label>
          </div>

          {resultats.length === 0 ? (
            <p className="mt-6 text-lg text-nuit">
              Aucune annonce ne correspond à votre recherche.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
              {resultats.map((annonce) => (
                <AnnonceCard key={annonce.id} annonce={annonce} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
