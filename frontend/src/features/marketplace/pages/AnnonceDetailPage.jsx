// AnnonceDetailPage.jsx : la fiche d'UNE annonce, lue depuis l'API.
// Entrée : le numéro de l'annonce, lu dans l'adresse (par exemple /marche/3).
// Sortie : photo, prix, informations, vendeur et boutons de contact.
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { lireAnnonce } from '../../../lib/api'
import { fondsPhoto } from '../data/categories'

// Le lien "Retour au marché", utilisé dans plusieurs cas (écrit une seule fois)
function LienRetour() {
  return (
    <Link to="/marche" className="inline-block min-h-11 py-2 text-base font-bold text-feuille">
      ← Retour au marché
    </Link>
  )
}

// Ce composant s'occupe de UNE annonce. "key={id}" (plus bas) le recrée à neuf
// à chaque nouveau numéro : l'état de l'annonce précédente ne reste pas.
function FicheAnnonce({ id }) {
  const [annonce, setAnnonce] = useState(null) // l'annonce reçue de l'API
  const [chargement, setChargement] = useState(true) // true tant qu'on attend la réponse
  const [erreur, setErreur] = useState('') // message d'erreur ('' = pas d'erreur)
  const [introuvable, setIntrouvable] = useState(false) // true si l'API répond "404 : n'existe pas"
  const [imageCassee, setImageCassee] = useState(false) // true si la photo ne se charge pas
  const [messageContact, setMessageContact] = useState('') // message des boutons de contact

  useEffect(() => {
    let annule = false // devient true si on quitte la page avant la réponse

    lireAnnonce(id)
      .then((donnees) => {
        if (!annule) setAnnonce(donnees)
      })
      .catch((e) => {
        if (annule) return
        // statut 404 = cette annonce n'existe pas ; autre cas = vraie erreur
        if (e.statut === 404) setIntrouvable(true)
        else setErreur(e.message)
      })
      .finally(() => {
        if (!annule) setChargement(false)
      })

    return () => {
      annule = true
    }
  }, [id])

  if (chargement) {
    return (
      <section>
        <LienRetour />
        <p role="status" className="mt-4 text-lg text-doux">Chargement de l'annonce…</p>
      </section>
    )
  }

  if (introuvable) {
    return (
      <section>
        <LienRetour />
        <h1 className="mt-2 font-titre text-3xl font-bold text-nuit">Annonce introuvable</h1>
        <p className="mt-2 text-lg text-doux">Cette annonce n'existe pas ou a été retirée.</p>
      </section>
    )
  }

  if (erreur) {
    return (
      <section>
        <LienRetour />
        <p role="alert" className="mt-4 rounded-xl bg-white p-4 text-lg font-semibold text-laterite">
          {erreur}
        </p>
      </section>
    )
  }

  // ----- Ici, l'annonce est bien arrivée -----
  const fondPhoto = fondsPhoto[annonce.categorie.code] ?? 'bg-sable'
  const prix = annonce.prix.toLocaleString('fr-FR')
  const estDisponible = annonce.statut === 'disponible'

  // "?." lit une valeur seulement si elle existe ; "??" donne une valeur de secours.
  // On prend la première photo de la liste, sinon la photo principale (peut être null).
  const urlPhoto = annonce.photos?.[0] ?? annonce.photo_principale
  const afficherPhoto = urlPhoto && !imageCassee

  // La date de mise à jour, écrite en toutes lettres : "15 décembre 2026"
  const dateMiseAJour = new Date(annonce.date_mise_a_jour).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // Le vrai numéro viendra de l'API : GET /annonces/{id}/contact (réservé aux utilisateurs connectés)
  function afficherContact() {
    setMessageContact(
      "Le numéro du vendeur s'affichera ici pour les utilisateurs connectés (GET /annonces/{id}/contact)."
    )
  }

  return (
    <section>
      <LienRetour />

      {/* En colonne sur téléphone ; photo à gauche et infos à droite sur ordinateur */}
      <div className="mt-2 flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-10">
        {/* Grande photo (ou bloc coloré de secours) */}
        {afficherPhoto ? (
          <img
            src={urlPhoto}
            alt={annonce.titre}
            width="800"
            height="600"
            decoding="async"
            onError={() => setImageCassee(true)}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        ) : (
          <div
            className={`aspect-[4/3] flex items-center justify-center rounded-2xl px-4 text-center text-xl font-semibold text-nuit ${fondPhoto}`}
          >
            Photo · {annonce.titre}
          </div>
        )}

        {/* Informations */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-base">
            <span
              className={`rounded-full px-3 py-1 font-bold ${
                estDisponible ? 'bg-feuille text-white' : 'bg-sable text-nuit'
              }`}
            >
              {estDisponible ? 'Disponible' : 'Sur commande'}
            </span>
            <span className="text-doux">{annonce.categorie.nom}</span>
          </div>

          <h1 className="font-titre text-4xl font-bold text-nuit">{annonce.titre}</h1>

          <p className="font-titre text-3xl font-bold text-laterite">
            {prix} FCFA <span className="text-xl">/ {annonce.unite}</span>
          </p>

          {/* Deux cases d'information côte à côte */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3">
              <p className="text-base text-doux">Quantité disponible</p>
              <p className="text-lg font-bold text-nuit">
                {annonce.quantite_disponible} {annonce.unite}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3">
              <p className="text-base text-doux">Commande minimum</p>
              <p className="text-lg font-bold text-nuit">
                {annonce.quantite_minimum} {annonce.unite}
              </p>
            </div>
          </div>

          <p className="text-lg text-nuit">Lieu : {annonce.lieu}</p>
          {/* Si la description est vide, on affiche un texte par défaut */}
          <p className="text-lg text-nuit">{annonce.description || 'Aucune description.'}</p>
          <p className="text-base text-doux">
            Livraison : {annonce.mode_livraison || 'À convenir avec le vendeur'}
          </p>
          <p className="text-base text-doux">Mise à jour le {dateMiseAJour}</p>

          {/* Carte du vendeur : un clic ouvre son profil */}
          <Link
            to={`/vendeurs/${annonce.vendeur.id}`}
            className="flex items-center gap-3 rounded-2xl bg-white p-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-feuille/40"
          >
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-sable text-sm font-bold text-nuit">
              [Logo]
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold text-nuit">{annonce.vendeur.nom}</p>
              <p className="text-base text-doux">
                <span className="capitalize">{annonce.vendeur.profil}</span> · {annonce.lieu}
              </p>
            </div>
            <span className="text-base font-bold text-feuille">Voir le profil →</span>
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
          {messageContact !== '' && (
            <p role="status" className="rounded-xl bg-soleil/30 p-3 text-base text-nuit">
              {messageContact}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

// La page elle-même : elle lit le numéro dans l'adresse et le donne à FicheAnnonce.
// "key={id}" force un composant tout neuf à chaque changement de numéro.
export default function AnnonceDetailPage() {
  const { id } = useParams()
  return <FicheAnnonce key={id} id={id} />
}