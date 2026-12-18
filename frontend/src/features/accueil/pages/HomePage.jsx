// HomePage.jsx : la page d'accueil publique de rido.
// Les annonces viennent maintenant de l'API (le back-end de mon frère), plus des fausses données.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listerAnnonces } from "../../../lib/api";
import AnnonceCard from "../../marketplace/components/AnnonceCard";
import { profils } from "../../auth/data/profils";

// Les trois grandes entrées de la plateforme. Elles ne sont pas encore construites :
// on les affiche avec l'étiquette "Bientôt disponible" et sans lien.
const services = [
  {
    titre: "Anticipez avec la météo",
    texte: "Consultez les prévisions et recevez des alertes agricoles.",
  },
  {
    titre: "Échangez avec l'assistant IA",
    texte: "Posez vos questions et obtenez des conseils, avec leurs sources.",
  },
  {
    titre: "Gérez votre exploitation",
    texte: "Suivez vos parcelles, vos stocks et vos revenus.",
  },
];

export default function HomePage() {
  // Trois "boîtes à mémoire" pour les annonces venues de l'API
  const [annonces, setAnnonces] = useState([]); // la liste reçue
  const [chargement, setChargement] = useState(true); // true tant qu'on attend la réponse
  const [erreur, setErreur] = useState(""); // message d'erreur ('' = pas d'erreur)

  // useEffect : s'exécute UNE fois, à l'arrivée sur la page (à cause du [] à la fin).
  useEffect(() => {
    // "annule" devient true si l'utilisateur quitte la page avant la réponse :
    // on ignore alors la réponse, pour ne pas modifier une page qui n'existe plus.
    let annule = false;

    listerAnnonces({ tri: "recent" })
      .then((donnees) => {
        // La réponse a la forme { count, results: [...] } : on garde les 4 premières annonces
        if (!annule) setAnnonces(donnees.results.slice(0, 4));
      })
      .catch((e) => {
        if (!annule) setErreur(e.message);
      })
      .finally(() => {
        if (!annule) setChargement(false);
      });

    // Cette fonction s'exécute quand on quitte la page
    return () => {
      annule = true;
    };
  }, []);

  return (
    // Les sections sont rangées en colonne, avec 64 px d'espace entre elles
    <div className="flex flex-col gap-16">
      {/* ----- 1. Bandeau d'ouverture ----- */}
      <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-base font-bold uppercase tracking-wide text-feuille">
            L'écosystème agricole du Togo
          </p>
          <h1 className="mt-2 font-titre text-4xl font-bold leading-tight text-nuit md:text-5xl">
            L'agriculture avance avec vous.
          </h1>
          <p className="mt-4 text-lg text-doux">
            Cultivez, gérez, vendez et développez votre activité avec rido.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/inscription"
              className="inline-flex min-h-12 items-center rounded-xl bg-feuille px-6 text-lg font-bold text-white"
            >
              Commencer gratuitement
            </Link>
            <Link
              to="/marche"
              className="inline-flex min-h-12 items-center rounded-xl border-2 border-feuille px-6 text-lg font-bold text-feuille"
            >
              Voir le marché
            </Link>
          </div>
        </div>

        {/* Photo d'ouverture : pas de chargement différé, car elle est visible dès l'arrivée */}
        <img
          src="/images/accueil/ouverture.webp"
          alt="Étal de marché avec des poivrons rouges, jaunes et verts, des carottes et des concombres"
          width="1280"
          height="960"
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
      </section>

      {/* ----- 2. Accès par profil ----- */}
      <section>
        <h2 className="font-titre text-2xl font-bold text-nuit">Je suis…</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profils
            .filter((p) => p.code !== "autre")
            .map((p) => (
              <li key={p.code}>
                <Link
                  to="/inscription"
                  className="inline-flex min-h-11 items-center rounded-full border-2 border-sable bg-white px-4 text-base font-semibold text-nuit"
                >
                  {p.libelle}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      {/* ----- 3. Le marché agricole (les 4 annonces les plus récentes, depuis l'API) ----- */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-titre text-2xl font-bold text-nuit">
            Le marché agricole
          </h2>
          <Link
            to="/marche"
            className="text-base font-bold text-feuille underline"
          >
            Voir tout le marché →
          </Link>
        </div>

        {/* Les trois cas possibles, affichés selon l'état de la page */}
        {chargement && (
          <p role="status" className="mt-4 text-lg text-doux">
            Chargement des annonces…
          </p>
        )}
        {erreur && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-white p-4 text-lg font-semibold text-laterite"
          >
            {erreur}
          </p>
        )}
        {!chargement && !erreur && annonces.length === 0 && (
          <p className="mt-4 text-lg text-doux">
            Aucune annonce pour le moment.
          </p>
        )}
        {annonces.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {annonces.map((annonce) => (
              <AnnonceCard key={annonce.id} annonce={annonce} />
            ))}
          </div>
        )}
      </section>

      {/* ----- 4. Les trois grandes entrées (à venir) ----- */}
      <section>
        <h2 className="font-titre text-2xl font-bold text-nuit">
          Ce que rido vous apportera
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.titre} className="rounded-2xl bg-white p-5">
              <span className="inline-block rounded-full bg-soleil/30 px-3 py-1 text-sm font-bold text-nuit">
                Bientôt disponible
              </span>
              <h3 className="mt-3 font-titre text-xl font-bold text-nuit">
                {service.titre}
              </h3>
              <p className="mt-1 text-base text-doux">{service.texte}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ----- 5. Appel à l'inscription ----- */}
      <section className="flex flex-col gap-4 rounded-3xl bg-nuit p-8 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-titre text-2xl font-bold">
            Toute votre activité agricole, au même endroit.
          </h2>
          <p className="mt-1 text-lg text-sable">
            Créez votre compte gratuit en quelques minutes.
          </p>
        </div>
        <Link
          to="/inscription"
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-soleil px-6 text-lg font-bold text-nuit"
        >
          Commencer gratuitement
        </Link>
      </section>
    </div>
  );
}
