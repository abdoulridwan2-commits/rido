// MarketplacePage.jsx : la page du marché, branchée à l'API.
// Entrées : tout ce que l'utilisateur tape, coche ou choisit (recherche, catégorie,
//           filtres, tri, numéro de page).
// Sortie : la liste des annonces renvoyée par l'API pour ces critères.
import { useEffect, useState } from "react";
import { listerAnnonces } from "../../../lib/api";
import useDebounce from "../../../lib/useDebounce";
import { categories } from "../data/categories";
import AnnonceCard from "../components/AnnonceCard";
import FiltresPanel from "../components/FiltresPanel";

// Nombre d'annonces par page : la même valeur que PAGE_SIZE dans le back-end
const ANNONCES_PAR_PAGE = 20;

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
  // ----- Ce que l'utilisateur choisit (les "boîtes à mémoire" de la page) -----
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState(""); // '' = toutes les catégories
  const [filtres, setFiltres] = useState(filtresInitiaux);
  const [tri, setTri] = useState("recent"); // 'recent', 'prix_asc' ou 'prix_desc'
  const [page, setPage] = useState(1); // numéro de la page de résultats
  const [filtresOuverts, setFiltresOuverts] = useState(false); // panneau visible sur téléphone ?

  // ----- Ce que l'API a répondu -----
  // "cle" = le résumé de la demande à laquelle correspond cette réponse
  const [resultat, setResultat] = useState({
    cle: null,
    donnees: null,
    erreur: "",
  });

  // ----- Les textes tapés sont "retardés" de 0,4 s -----
  // Ainsi, on n'interroge pas l'API à chaque lettre, mais une fois la frappe terminée.
  const rechercheDiff = useDebounce(recherche, 400);
  const lieuDiff = useDebounce(filtres.lieu, 400);
  const prixMinDiff = useDebounce(filtres.prixMin, 400);
  const prixMaxDiff = useDebounce(filtres.prixMax, 400);

  // ----- La demande envoyée à l'API (les noms sont ceux de docs/api.md) -----
  const parametres = {
    q: rechercheDiff,
    categorie,
    lieu: lieuDiff,
    prix_min: prixMinDiff,
    prix_max: prixMaxDiff,
    statut: filtres.statut,
    type_vendeur: filtres.types.join(","), // ['producteur', 'cooperative'] devient "producteur,cooperative"
    tri,
    page,
  };
  // On transforme la demande en texte : dès que ce texte change, on refait l'appel à l'API
  const cle = JSON.stringify(parametres);

  useEffect(() => {
    // "annule" devient true si une nouvelle demande part avant la réponse :
    // on ignore alors l'ancienne réponse (sinon elle pourrait écraser la nouvelle)
    let annule = false;

    listerAnnonces(JSON.parse(cle))
      .then((donnees) => {
        if (!annule) setResultat({ cle, donnees, erreur: "" });
      })
      .catch((e) => {
        if (!annule) setResultat({ cle, donnees: null, erreur: e.message });
      });

    return () => {
      annule = true;
    };
  }, [cle]);

  // ----- Ce qu'on affiche, déduit de l'état ci-dessus -----
  const donnees = resultat.donnees;
  // On attend encore la réponse tant que celle qu'on a ne correspond pas à la demande actuelle
  const chargement = resultat.cle !== cle;
  const erreur = chargement ? "" : resultat.erreur;
  const nombrePages = donnees
    ? Math.max(1, Math.ceil(donnees.count / ANNONCES_PAR_PAGE))
    : 1;

  // Nombre de filtres actifs (affiché sur le bouton "Filtres" du téléphone)
  const nbFiltres = [
    filtres.lieu !== "",
    filtres.prixMin !== "",
    filtres.prixMax !== "",
    filtres.statut !== "",
    filtres.types.length > 0,
  ].filter(Boolean).length;

  // ----- Les actions de l'utilisateur : chaque changement ramène à la page 1 -----
  function changerRecherche(texte) {
    setRecherche(texte);
    setPage(1);
  }
  function choisirCategorie(code) {
    setCategorie(code);
    setPage(1);
  }
  function changerFiltres(nouveauxFiltres) {
    setFiltres(nouveauxFiltres);
    setPage(1);
  }
  function changerTri(valeur) {
    setTri(valeur);
    setPage(1);
  }
  function allerALaPage(numero) {
    setPage(numero);
    window.scrollTo(0, 0); // on remonte en haut de la page
  }

  return (
    <section>
      <h1 className="font-titre text-4xl font-bold text-nuit">
        Le marché agricole
      </h1>

      {/* Barre de recherche */}
      <input
        type="search"
        aria-label="Rechercher un produit"
        placeholder="Que cherchez-vous ? Maïs, tomates, poulets…"
        value={recherche}
        onChange={(e) => changerRecherche(e.target.value)}
        className="mt-6 w-full min-h-12 rounded-xl border-2 border-sable bg-white px-4 text-lg focus:border-feuille focus:outline-none"
      />

      {/* Boutons de catégories */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choisirCategorie("")}
          aria-pressed={categorie === ""}
          className={`min-h-11 rounded-full px-4 text-base font-semibold ${styleBouton(categorie === "")}`}
        >
          Tout
        </button>
        {categories.map((cat) => (
          <button
            key={cat.code}
            type="button"
            onClick={() => choisirCategorie(cat.code)}
            aria-pressed={categorie === cat.code}
            className={`min-h-11 rounded-full px-4 text-base font-semibold ${styleBouton(categorie === cat.code)}`}
          >
            {cat.nom}
          </button>
        ))}
      </div>

      {/* Mise en page : en colonne sur téléphone, filtres à gauche et liste à droite sur ordinateur */}
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="lg:w-72 lg:shrink-0">
          {/* Bouton visible seulement sur téléphone */}
          <button
            type="button"
            onClick={() => setFiltresOuverts(!filtresOuverts)}
            aria-expanded={filtresOuverts}
            className="min-h-12 w-full rounded-xl bg-feuille px-4 font-bold text-white lg:hidden"
          >
            Filtres{nbFiltres > 0 ? ` (${nbFiltres})` : ""}
          </button>

          <div
            className={`${filtresOuverts ? "block" : "hidden"} mt-3 lg:mt-0 lg:block`}
          >
            <FiltresPanel
              filtres={filtres}
              setFiltres={changerFiltres}
              onReinitialiser={() => changerFiltres(filtresInitiaux)}
            />
          </div>
        </aside>

        {/* Colonne de la liste ("min-w-0" évite qu'elle déborde de l'écran) */}
        <div className="min-w-0 flex-1">
          {/* Premier chargement : on n'a encore rien reçu */}
          {donnees === null && !erreur && (
            <p role="status" className="text-lg text-doux">
              Chargement des annonces…
            </p>
          )}

          {/* Erreur (serveur éteint, connexion coupée...) */}
          {erreur && (
            <p
              role="alert"
              className="rounded-xl bg-white p-4 text-lg font-semibold text-laterite"
            >
              {erreur}
            </p>
          )}

          {/* Résultats */}
          {donnees && !erreur && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* aria-live : les lecteurs d'écran annoncent le nouveau nombre de résultats */}
                <p aria-live="polite" className="text-base text-doux">
                  {chargement
                    ? "Mise à jour…"
                    : `${donnees.count} ${donnees.count > 1 ? "annonces" : "annonce"}`}
                </p>
                <label className="flex items-center gap-2 text-base text-nuit">
                  Trier
                  <select
                    value={tri}
                    onChange={(e) => changerTri(e.target.value)}
                    className="min-h-11 rounded-xl border-2 border-sable bg-white px-3"
                  >
                    <option value="recent">Plus récentes</option>
                    <option value="prix_asc">Prix croissant</option>
                    <option value="prix_desc">Prix décroissant</option>
                  </select>
                </label>
              </div>

              {donnees.count === 0 ? (
                <p className="mt-6 text-lg text-nuit">
                  Aucune annonce ne correspond à votre recherche.
                </p>
              ) : (
                // Pendant la mise à jour, on garde l'ancienne liste, un peu transparente
                <div
                  aria-busy={chargement}
                  className={`mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 ${chargement ? "opacity-60" : ""}`}
                >
                  {donnees.results.map((annonce) => (
                    <AnnonceCard key={annonce.id} annonce={annonce} />
                  ))}
                </div>
              )}

              {/* Pagination : visible seulement s'il y a plus d'une page de résultats */}
              {nombrePages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="mt-6 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    disabled={!donnees.previous}
                    onClick={() => allerALaPage(page - 1)}
                    className="min-h-12 rounded-xl border-2 border-feuille px-5 font-bold text-feuille disabled:opacity-40"
                  >
                    Précédent
                  </button>
                  <span className="text-base text-doux">
                    Page {page} sur {nombrePages}
                  </span>
                  <button
                    type="button"
                    disabled={!donnees.next}
                    onClick={() => allerALaPage(page + 1)}
                    className="min-h-12 rounded-xl border-2 border-feuille px-5 font-bold text-feuille disabled:opacity-40"
                  >
                    Suivant
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
