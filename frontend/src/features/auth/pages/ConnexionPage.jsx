// ConnexionPage.jsx : connexion avec le téléphone et le mot de passe.
// Entrées : le numéro et le mot de passe écrits par l'utilisateur.
// Sortie : à la fin, un résumé de ce qui serait envoyé à l'API (POST /auth/connexion).
//          Pour l'instant, personne n'est vraiment connecté.
import { useState } from "react";
import { Link } from "react-router-dom";
import { profils } from "../data/profils";
import Champ from "../../../components/Champ";
import { telephoneValide, formaterTelephone } from "../../../lib/telephone";

export default function ConnexionPage() {
  // Les "boîtes à mémoire" de la page
  const [champs, setChamps] = useState({ telephone: "", mot_de_passe: "" });
  const [erreurs, setErreurs] = useState({}); // messages d'erreur, par champ
  const [termine, setTermine] = useState(false); // true quand la connexion "est faite"

  // Change UN champ et garde l'autre tel quel
  function changer(nom, valeur) {
    setChamps({ ...champs, [nom]: valeur });
  }

  // Vérifie les champs. S'il n'y a aucune erreur, on passe à l'écran final.
  function seConnecter(evenement) {
    evenement.preventDefault(); // empêche le navigateur de recharger la page
    const e = {};
    if (!telephoneValide(champs.telephone))
      e.telephone = "Numéro invalide : 8 chiffres, avec ou sans +228.";
    if (champs.mot_de_passe === "")
      e.mot_de_passe = "Écrivez votre mot de passe.";
    setErreurs(e);
    if (Object.keys(e).length === 0) setTermine(true);
  }

  // ----- Écran final -----
  if (termine) {
    // Les données qui seraient envoyées à POST /auth/connexion (sans le mot de passe affiché)
    const donnees = { telephone: formaterTelephone(champs.telephone) };
    return (
      <section className="mx-auto max-w-xl">
        <h1 className="font-titre text-3xl font-bold text-nuit">
          Connexion de démonstration
        </h1>
        <p className="mt-2 text-lg text-doux">
          L'API n'est pas encore connectée : personne n'est vraiment connecté.
          Voici ce que rido enverra à POST /auth/connexion (le mot de passe est
          envoyé aussi, mais n'est jamais affiché) :
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-nuit p-4 text-base text-white">
          {JSON.stringify(donnees, null, 2)}
        </pre>
        <Link
          to="/marche"
          className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-feuille px-6 text-lg font-bold text-white"
        >
          Découvrir le marché
        </Link>
      </section>
    );
  }

  // ----- Écran du formulaire -----
  return (
    <section className="mx-auto max-w-xl">
      {/* noValidate : on laisse notre propre vérification gérer les messages d'erreur */}
      <form onSubmit={seConnecter} noValidate className="flex flex-col gap-4">
        <h1 className="font-titre text-3xl font-bold text-nuit">
          Se connecter
        </h1>
        <p className="text-lg text-doux">Bon retour sur rido.</p>

        <Champ
          id="telephone"
          label="Numéro de téléphone"
          type="tel"
          inputMode="tel"
          placeholder="+228 …"
          value={champs.telephone}
          onChange={(v) => changer("telephone", v)}
          erreur={erreurs.telephone}
          autoComplete="tel"
        />
        <Champ
          id="mot_de_passe"
          label="Mot de passe"
          type="password"
          value={champs.mot_de_passe}
          onChange={(v) => changer("mot_de_passe", v)}
          erreur={erreurs.mot_de_passe}
          autoComplete="current-password"
        />

        <button
          type="submit"
          className="min-h-12 rounded-xl bg-feuille text-lg font-bold text-white"
        >
          Se connecter
        </button>

        <p className="text-base text-doux">
          Pas encore de compte ?{" "}
          <Link to="/inscription" className="font-bold text-feuille underline">
            Créer un compte
          </Link>
        </p>
      </form>
    </section>
  );
}
