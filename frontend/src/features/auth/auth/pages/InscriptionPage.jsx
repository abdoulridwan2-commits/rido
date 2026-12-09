// InscriptionPage.jsx : création de compte en 2 étapes.
// Entrées : ce que l'utilisateur écrit (étape 1) et le profil qu'il choisit (étape 2).
// Sortie : à la fin, un résumé des données qui seraient envoyées à l'API
//          (POST /auth/inscription). Pour l'instant, rien n'est envoyé nulle part.
import { useState } from "react";
import { Link } from "react-router-dom";
import { profils } from "../data/profils";

// Enlève les espaces, points et tirets d'un numéro : "90 12-34.56" devient "90123456".
function nettoyerTelephone(texte) {
  return texte.replace(/[\s.-]/g, "");
}

// Un numéro est valide s'il a 8 chiffres, avec ou sans "+228" devant.
// L'expression ^(\+228)?\d{8}$ veut dire : début, "+228" facultatif, 8 chiffres, fin.
function telephoneValide(texte) {
  return /^(\+228)?\d{8}$/.test(nettoyerTelephone(texte));
}

// Met le numéro au format international attendu par l'API : "+228" + 8 chiffres.
function formaterTelephone(texte) {
  return "+228" + nettoyerTelephone(texte).replace(/^\+228/, "");
}

// Un champ de formulaire réutilisable : étiquette + zone de saisie + message d'erreur.
// Entrées : id, label, value, onChange, erreur (texte ou rien), et quelques réglages.
function Champ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  erreur,
  inputMode,
  autoComplete,
}) {
  return (
    <div>
      {/* htmlFor relie l'étiquette à la zone de saisie : cliquer sur le texte active le champ */}
      <label htmlFor={id} className="text-base font-semibold text-nuit">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={autoComplete}
        aria-invalid={erreur ? "true" : "false"}
        aria-describedby={erreur ? `${id}-erreur` : undefined}
        className={`mt-1 w-full min-h-12 rounded-xl border-2 bg-white px-3 text-lg focus:outline-none ${
          erreur ? "border-laterite" : "border-sable focus:border-feuille"
        }`}
      />
      {/* role="alert" : les lecteurs d'écran annoncent l'erreur dès qu'elle apparaît */}
      {erreur && (
        <p
          id={`${id}-erreur`}
          role="alert"
          className="mt-1 text-base font-semibold text-laterite"
        >
          {erreur}
        </p>
      )}
    </div>
  );
}

export default function InscriptionPage() {
  // Les "boîtes à mémoire" de la page
  const [etape, setEtape] = useState(1); // 1 ou 2
  const [champs, setChamps] = useState({
    nom_complet: "",
    telephone: "",
    ville: "",
    mot_de_passe: "",
    accepte: false,
  });
  const [profil, setProfil] = useState(""); // code du profil choisi ('' = aucun)
  const [erreurs, setErreurs] = useState({}); // messages d'erreur, par champ
  const [termine, setTermine] = useState(false); // true quand l'inscription est "faite"

  // Change UN champ et garde les autres tels quels
  function changer(nom, valeur) {
    setChamps({ ...champs, [nom]: valeur });
  }

  // Vérifie l'étape 1. S'il n'y a aucune erreur, on passe à l'étape 2.
  function continuer(evenement) {
    evenement.preventDefault(); // empêche le navigateur de recharger la page
    const e = {};
    if (champs.nom_complet.trim() === "")
      e.nom_complet = "Écrivez votre nom complet.";
    if (!telephoneValide(champs.telephone))
      e.telephone = "Numéro invalide : 8 chiffres, avec ou sans +228.";
    if (champs.ville.trim() === "")
      e.ville = "Écrivez votre ville ou localité.";
    if (champs.mot_de_passe.length < 6)
      e.mot_de_passe = "Le mot de passe doit avoir au moins 6 caractères.";
    if (!champs.accepte)
      e.accepte = "Vous devez accepter les conditions d'utilisation.";
    setErreurs(e);
    // Object.keys(e).length === 0 : il n'y a aucune erreur
    if (Object.keys(e).length === 0) setEtape(2);
  }

  // Vérifie l'étape 2 : un profil doit être choisi.
  function terminer() {
    if (profil === "") {
      setErreurs({ profil: "Choisissez votre activité principale." });
      return;
    }
    setErreurs({});
    setTermine(true);
  }

  // ----- Écran final -----
  if (termine) {
    // Les données qui seraient envoyées à POST /auth/inscription.
    // Le mot de passe n'est volontairement PAS affiché.
    const donnees = {
      nom_complet: champs.nom_complet.trim(),
      telephone: formaterTelephone(champs.telephone),
      ville: champs.ville.trim(),
      profil,
    };
    return (
      <section className="mx-auto max-w-xl">
        <h1 className="font-titre text-3xl font-bold text-nuit">
          Inscription de démonstration terminée
        </h1>
        <p className="mt-2 text-lg text-doux">
          L'API n'est pas encore connectée : aucun compte n'a été créé. Voici ce
          que rido enverra à POST /auth/inscription (le mot de passe est envoyé
          aussi, mais n'est jamais affiché) :
        </p>
        {/* <pre> garde les retours à la ligne ; JSON.stringify transforme l'objet en texte */}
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

  // ----- Écrans des étapes 1 et 2 -----
  return (
    <section className="mx-auto max-w-xl">
      {/* Indicateur de progression */}
      <p className="text-base font-semibold text-doux">Étape {etape} sur 2</p>
      <div className="mt-2 h-2 rounded-full bg-sable">
        <div
          className={`h-2 rounded-full bg-feuille ${etape === 1 ? "w-1/2" : "w-full"}`}
        />
      </div>

      {etape === 1 ? (
        // noValidate : on laisse notre propre vérification gérer les messages d'erreur
        <form
          onSubmit={continuer}
          noValidate
          className="mt-6 flex flex-col gap-4"
        >
          <h1 className="font-titre text-3xl font-bold text-nuit">
            Créer mon compte
          </h1>
          <p className="text-lg text-doux">
            Gratuit. Il vous faut seulement un numéro de téléphone.
          </p>

          <Champ
            id="nom_complet"
            label="Nom complet"
            value={champs.nom_complet}
            onChange={(v) => changer("nom_complet", v)}
            erreur={erreurs.nom_complet}
            autoComplete="name"
          />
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
            id="ville"
            label="Ville ou localité"
            placeholder="Ex. Kara"
            value={champs.ville}
            onChange={(v) => changer("ville", v)}
            erreur={erreurs.ville}
          />
          <Champ
            id="mot_de_passe"
            label="Mot de passe"
            type="password"
            placeholder="6 caractères minimum"
            value={champs.mot_de_passe}
            onChange={(v) => changer("mot_de_passe", v)}
            erreur={erreurs.mot_de_passe}
            autoComplete="new-password"
          />

          {/* Case à cocher des conditions */}
          <div>
            <label className="flex items-start gap-3 text-base text-nuit">
              <input
                type="checkbox"
                checked={champs.accepte}
                onChange={(e) => changer("accepte", e.target.checked)}
                className="mt-1 size-6 shrink-0 accent-feuille"
              />
              J'accepte les conditions d'utilisation et la politique de
              confidentialité (à rédiger).
            </label>
            {erreurs.accepte && (
              <p
                role="alert"
                className="mt-1 text-base font-semibold text-laterite"
              >
                {erreurs.accepte}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="min-h-12 rounded-xl bg-feuille text-lg font-bold text-white"
          >
            Continuer
          </button>
        </form>
      ) : (
        <div className="mt-6">
          <h1 className="font-titre text-3xl font-bold text-nuit">
            Vous êtes…
          </h1>
          <p className="mt-2 text-lg text-doux">
            Choisissez votre activité principale. Votre espace sera adapté.
          </p>

          {/* Grille de 8 cartes : 2 colonnes sur téléphone, 4 sur écran moyen */}
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {profils.map((p) => (
              <button
                key={p.code}
                type="button"
                onClick={() => setProfil(p.code)}
                aria-pressed={profil === p.code}
                className={`min-h-24 rounded-2xl p-3 text-left ${
                  profil === p.code
                    ? "border-4 border-feuille bg-[#EAF3EC]"
                    : "border-2 border-sable bg-white"
                }`}
              >
                <span className="block text-lg font-bold text-nuit">
                  {p.libelle}
                </span>
                <span className="block text-base text-doux">
                  {p.description}
                </span>
              </button>
            ))}
          </div>

          {erreurs.profil && (
            <p
              role="alert"
              className="mt-3 text-base font-semibold text-laterite"
            >
              {erreurs.profil}
            </p>
          )}
          <p className="mt-3 text-base text-doux">
            Vous pourrez ajouter un autre profil plus tard.
          </p>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setEtape(1)}
              className="min-h-12 flex-1 rounded-xl border-2 border-feuille text-lg font-bold text-feuille"
            >
              Retour
            </button>
            <button
              type="button"
              onClick={terminer}
              className="min-h-12 flex-[1.4] rounded-xl bg-feuille text-lg font-bold text-white"
            >
              Terminer
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
