// VendeurPage.jsx : le profil public d'UN vendeur et ses annonces.
// Entrée : le numéro du vendeur, lu dans l'adresse (par exemple /vendeurs/2).
// Sortie : en-tête, présentation et liste de ses annonces.
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { trouverVendeur, annoncesDuVendeur } from "../data/annoncesExemple";
import AnnonceCard from "../components/AnnonceCard";

export default function VendeurPage() {
  // useParams lit le numéro dans l'adresse ; Number(...) le transforme en nombre
  const { id } = useParams();
  const vendeur = trouverVendeur(Number(id));

  // Mémoire du message affiché quand on clique sur "Contacter"
  const [messageContact, setMessageContact] = useState("");

  // Vendeur inconnu : message clair et lien de retour
  if (!vendeur) {
    return (
      <section>
        <h1 className="font-titre text-3xl font-bold text-nuit">
          Vendeur introuvable
        </h1>
        <p className="mt-2 text-lg text-doux">
          Ce vendeur n'existe pas ou n'a plus d'annonce.
        </p>
        <Link
          to="/marche"
          className="mt-4 inline-block font-bold text-feuille underline"
        >
          Retour au marché
        </Link>
      </section>
    );
  }

  const annonces = annoncesDuVendeur(vendeur.id);

  return (
    <section>
      <Link
        to="/marche"
        className="inline-block min-h-11 py-2 text-base font-bold text-feuille"
      >
        ← Retour au marché
      </Link>

      {/* En-tête : bloc vert foncé avec la photo, le nom et le bouton de contact */}
      <div className="mt-2 rounded-2xl bg-nuit p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-sable text-sm font-bold text-nuit">
            [Photo]
          </div>
          <div>
            <h1 className="font-titre text-3xl font-bold">{vendeur.nom}</h1>
            <p className="text-lg text-sable">
              <span className="capitalize">{vendeur.profil}</span> ·{" "}
              {vendeur.ville}
            </p>
          </div>
        </div>

        {/* Petites pastilles d'information */}
        <div className="mt-4 flex flex-wrap gap-2 text-base">
          <span className="rounded-full bg-white/15 px-3 py-1">
            {vendeur.nombre_annonces}{" "}
            {vendeur.nombre_annonces > 1 ? "annonces" : "annonce"}
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1">
            Membre depuis {vendeur.date_inscription}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setMessageContact(
              "Le numéro du vendeur s'affichera ici quand l'API sera connectée (GET /annonces/{id}/contact).",
            )
          }
          className="mt-4 min-h-12 rounded-xl bg-soleil px-6 text-lg font-bold text-nuit"
        >
          Contacter
        </button>

        {/* role="status" : les lecteurs d'écran annoncent ce message quand il apparaît */}
        {messageContact !== "" && (
          <p
            role="status"
            className="mt-3 rounded-xl bg-white/15 p-3 text-base"
          >
            {messageContact}
          </p>
        )}
      </div>

      {/* Présentation du vendeur */}
      <div className="mt-6 rounded-2xl bg-white p-4">
        <h2 className="font-titre text-xl font-bold text-nuit">À propos</h2>
        <p className="mt-2 text-lg text-nuit">{vendeur.description}</p>
        <p className="mt-2 text-base text-doux">
          Zone de vente : {vendeur.zone_de_vente}
        </p>
      </div>

      {/* Annonces du vendeur */}
      <h2 className="mt-8 font-titre text-2xl font-bold text-nuit">
        Annonces de ce vendeur
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {annonces.map((annonce) => (
          <AnnonceCard key={annonce.id} annonce={annonce} />
        ))}
      </div>
    </section>
  );
}
