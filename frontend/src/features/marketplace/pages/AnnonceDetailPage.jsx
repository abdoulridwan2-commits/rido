// AnnonceDetailPage.jsx : la fiche d'UNE annonce.
// Entrée : le numéro de l'annonce, lu dans l'adresse (par exemple /marche/3).
// Sortie : photo, prix, informations, vendeur et boutons de contact.

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { trouverAnnonce } from "../data/annoncesExemple";
import { fondsPhoto } from "../data/categories";

export default function AnnonceDetailPage() {
  // useParams lit le "3" de /marche/3.
  // C'est un texte : Number(...) le transforme en nombre.
  const { id } = useParams();
  const annonce = trouverAnnonce(Number(id));

  // Mémoire du message affiché quand on clique sur un bouton de contact
  const [messageContact, setMessageContact] = useState("");

  // Si l'annonce n'existe pas (adresse inventée), on affiche un message clair.
  if (!annonce) {
    return (
      <section>
        <h1 className="font-titre text-3xl font-bold text-nuit">
          Annonce introuvable
        </h1>

        <p className="mt-2 text-lg text-doux">
          Cette annonce n'existe pas ou a été retirée.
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

  const fondPhoto = fondsPhoto[annonce.categorie.code] ?? "bg-sable";
  const prix = annonce.prix.toLocaleString("fr-FR");
  const estDisponible = annonce.statut === "disponible";

  // Les vrais numéros viendront de l'API : GET /annonces/{id}/contact
  function afficherContact() {
    setMessageContact(
      "Le numéro du vendeur s'affichera ici quand l'API sera connectée (GET /annonces/{id}/contact).",
    );
  }

  return (
    <section>
      <Link
        to="/marche"
        className="inline-block min-h-11 py-2 text-base font-bold text-feuille"
      >
        ← Retour au marché
      </Link>

      {/* Mise en page : en colonne sur téléphone, photo à gauche et infos à droite sur ordinateur */}
      <div className="mt-2 flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-10">
        {/* Grande photo */}
        {annonce.photo_principale ? (
          <img
            src={annonce.photo_principale}
            alt={annonce.titre}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        ) : (
          <div
            className={`aspect-[4/3] flex items-center justify-center rounded-2xl px-4 text-center text-xl font-semibold text-nuit ${fondPhoto}`}
          >
            Grande photo · {annonce.titre}
          </div>
        )}

        {/* Informations */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-base">
            <span
              className={`rounded-full px-3 py-1 font-bold ${
                estDisponible ? "bg-feuille text-white" : "bg-sable text-nuit"
              }`}
            >
              {estDisponible ? "Disponible" : "Sur commande"}
            </span>

            <span className="text-doux">{annonce.categorie.nom}</span>
          </div>

          <h1 className="font-titre text-4xl font-bold text-nuit">
            {annonce.titre}
          </h1>

          <p className="font-titre text-3xl font-bold text-laterite">
            {prix} FCFA <span className="text-xl">/ {annonce.unite}</span>
          </p>

          {/* Deux cases d'information côte à côte */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3">
              <p className="text-base text-doux">Quantité disponible</p>
              <p className="text-lg font-bold text-nuit">
                {annonce.quantite_disponible}
              </p>
            </div>

            <div className="rounded-xl bg-white p-3">
              <p className="text-base text-doux">Commande minimum</p>
              <p className="text-lg font-bold text-nuit">
                {annonce.quantite_minimum}
              </p>
            </div>
          </div>

          <p className="text-lg text-nuit">Lieu : {annonce.lieu}</p>

          <p className="text-lg text-nuit">{annonce.description}</p>

          <p className="text-base text-doux">
            Livraison : {annonce.mode_livraison}
          </p>

          {/* Carte du vendeur : un clic ouvre son profil */}
          <Link
            to={`/vendeurs/${annonce.vendeur.id}`}
            className="flex items-center gap-3 rounded-2xl bg-white p-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-feuille/40"
          >
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-sable text-sm font-bold text-nuit">
              [Logo]
            </div>

            <div className="flex-1">
              <p className="text-lg font-bold text-nuit">
                {annonce.vendeur.nom}
              </p>

              <p className="text-base text-doux">
                <span className="capitalize">{annonce.vendeur.profil}</span> ·{" "}
                {annonce.lieu}
              </p>
            </div>

            <span className="text-base font-bold text-feuille">
              Voir le profil →
            </span>
          </Link>

          {/* Boutons de contact */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={afficherContact}
              className="min-h-12 flex-1 rounded-xl border-2 border-feuille px-5 text-lg font-bold text-feuille"
            >
              Appeler
            </button>

            <button
              type="button"
              onClick={afficherContact}
              className="min-h-12 flex-[1.4] rounded-xl bg-feuille px-5 text-lg font-bold text-white"
            >
              Envoyer un message
            </button>
          </div>

          {/* role="status" : les lecteurs d'écran annoncent ce message quand il apparaît */}
          {messageContact !== "" && (
            <p
              role="status"
              className="rounded-xl bg-soleil/30 p-3 text-base text-nuit"
            >
              {messageContact}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
