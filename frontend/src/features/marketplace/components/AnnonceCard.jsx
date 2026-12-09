// AnnonceCard.jsx : une "carte" qui présente UNE annonce (photo, titre, prix, lieu).
// Entrée (props) : "annonce", un objet comme ceux de annoncesExemple.js
// Sortie : un bloc d'interface à afficher dans une page.

// Table de correspondance : code de catégorie -> couleur de fond du bloc "photo".
// Les noms de classes sont écrits en entier pour que Tailwind les reconnaisse.
const fondsPhoto = {
  cereales: "bg-[#F1D98A]",
  fruits: "bg-[#F6C79B]",
  legumes: "bg-[#B5D8AB]",
  tubercules: "bg-[#DDBF98]",
  elevage: "bg-[#EBC9AE]",
  pisciculture: "bg-[#B4D3E3]",
  intrants: "bg-[#CFCDB8]",
};

export default function AnnonceCard({ annonce }) {
  // Couleur du bloc photo ; "bg-sable" si la catégorie est inconnue (?? = valeur de secours)
  const fondPhoto = fondsPhoto[annonce.categorie.code] ?? "bg-sable";

  // Prix écrit à la française : 4500 devient "4 500"
  const prix = annonce.prix.toLocaleString("fr-FR");

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm">
      {/* Zone photo : vraie image si elle existe, sinon un bloc coloré avec le nom du produit */}
      {annonce.photo_principale ? (
        <img
          src={annonce.photo_principale}
          alt={annonce.titre}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div
          className={`aspect-[4/3] flex items-center justify-center px-2 text-center text-base font-semibold text-nuit ${fondPhoto}`}
        >
          Photo · {annonce.titre}
        </div>
      )}

      {/* Texte de la carte */}
      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-titre text-lg font-bold text-nuit">
          {annonce.titre}
        </h3>
        <p className="text-xl font-bold text-laterite">
          {prix} FCFA / {annonce.unite}
        </p>
        <p className="text-base text-doux">
          <span className="capitalize">{annonce.vendeur.profil}</span> ·{" "}
          {annonce.lieu}
        </p>
      </div>
    </article>
  );
}
