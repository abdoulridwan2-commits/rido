// FiltresPanel.jsx : le panneau de filtres du marché.
// Entrées (props) :
//   filtres        -> les valeurs actuelles { lieu, prixMin, prixMax, statut, types }
//   setFiltres     -> la fonction pour changer ces valeurs
//   onReinitialiser -> la fonction qui remet tous les filtres à zéro
// Sortie : un bloc blanc avec les champs de filtre.

// Les types de vendeur proposés (mêmes codes que dans docs/api.md)
const typesVendeur = [
  { code: "producteur", libelle: "Producteur" },
  { code: "cooperative", libelle: "Coopérative" },
  { code: "eleveur", libelle: "Éleveur" },
  { code: "pisciculteur", libelle: "Pisciculteur" },
  { code: "fournisseur", libelle: "Fournisseur" },
];

// Style commun aux champs de saisie (écrit une seule fois pour ne pas se répéter)
const classeChamp =
  "mt-1 w-full min-h-12 rounded-xl border-2 border-sable bg-white px-3 text-base font-normal focus:border-feuille focus:outline-none";

export default function FiltresPanel({ filtres, setFiltres, onReinitialiser }) {
  // Change UN champ et garde les autres tels quels.
  // "...filtres" recopie toutes les valeurs, puis "[champ]: valeur" remplace celle qu'on veut.
  function changer(champ, valeur) {
    setFiltres({ ...filtres, [champ]: valeur });
  }

  // Coche ou décoche un type de vendeur dans la liste "types".
  function basculerType(code) {
    const dejaCoche = filtres.types.includes(code);
    const types = dejaCoche
      ? filtres.types.filter((t) => t !== code) // on l'enlève
      : [...filtres.types, code]; // on l'ajoute
    changer("types", types);
  }

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-white p-4">
      <h2 className="font-titre text-xl font-bold text-nuit">Filtres</h2>

      {/* Localisation : texte libre */}
      <label className="text-base font-semibold text-nuit">
        Localisation
        <input
          type="text"
          placeholder="Ville ou région"
          value={filtres.lieu}
          onChange={(e) => changer("lieu", e.target.value)}
          className={classeChamp}
        />
      </label>

      {/* Prix : deux champs côte à côte (min et max) */}
      <div className="flex gap-2">
        <label className="flex-1 text-base font-semibold text-nuit">
          Prix min
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="FCFA"
            value={filtres.prixMin}
            onChange={(e) => changer("prixMin", e.target.value)}
            className={classeChamp}
          />
        </label>
        <label className="flex-1 text-base font-semibold text-nuit">
          Prix max
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="FCFA"
            value={filtres.prixMax}
            onChange={(e) => changer("prixMax", e.target.value)}
            className={classeChamp}
          />
        </label>
      </div>

      {/* Disponibilité : liste déroulante */}
      <label className="text-base font-semibold text-nuit">
        Disponibilité
        <select
          value={filtres.statut}
          onChange={(e) => changer("statut", e.target.value)}
          className={classeChamp}
        >
          <option value="">Toutes</option>
          <option value="disponible">Disponible</option>
          <option value="sur_commande">Sur commande</option>
        </select>
      </label>

      {/* Type de vendeur : plusieurs cases à cocher */}
      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1 text-base font-semibold text-nuit">
          Type de vendeur
        </legend>
        {typesVendeur.map((type) => (
          <label
            key={type.code}
            className="flex min-h-11 items-center gap-3 text-base text-nuit"
          >
            <input
              type="checkbox"
              checked={filtres.types.includes(type.code)}
              onChange={() => basculerType(type.code)}
              className="size-5 accent-feuille"
            />
            {type.libelle}
          </label>
        ))}
      </fieldset>

      <button
        type="button"
        onClick={onReinitialiser}
        className="min-h-12 rounded-xl border-2 border-feuille font-bold text-feuille"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );
}
