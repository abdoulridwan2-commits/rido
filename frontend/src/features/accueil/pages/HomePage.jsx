// HomePage.jsx : la page d'accueil publique de rido.
// Sections : bandeau d'ouverture, accès par profil, marché, services à venir, appel à l'inscription.
import { Link } from "react-router-dom";
import { annoncesExemple } from "../../marketplace/data/annoncesExemple";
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
  return (
    // Les sections sont rangées en colonne, avec 64 px d'espace entre elles
    <div className="flex flex-col gap-16">
      {/* ----- 1. Bandeau d'ouverture ----- */}
      {/* Sur téléphone : une colonne. À partir de 1024 px : deux colonnes (texte | photo) */}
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
          {/* On affiche tous les profils sauf "autre", chacun menant à l'inscription */}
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

      {/* ----- 3. Le marché agricole (4 annonces d'exemple) ----- */}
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
        <p className="mt-1 text-base text-doux">Annonces d'exemple</p>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* slice(0, 4) : on prend seulement les 4 premières annonces de la liste */}
          {annoncesExemple.slice(0, 4).map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))}
        </div>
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
