// HomePage.jsx : page d'accueil. Elle affiche un titre et quelques annonces d'exemple.
import { annoncesExemple } from "../../marketplace/data/annoncesExemple";
import AnnonceCard from "../../marketplace/components/AnnonceCard";

export default function HomePage() {
  return (
    // Les deux sections sont rangées en colonne, avec 40 px d'espace entre elles
    <div className="flex flex-col gap-10">
      <section>
        <h1 className="font-titre text-4xl font-bold text-nuit">
          L'agriculture avance avec vous.
        </h1>
        <p className="mt-3 text-lg text-doux">
          Cultivez, gérez, vendez et développez votre activité avec rido.
        </p>
      </section>

      <section>
        <h2 className="font-titre text-2xl font-bold text-nuit">
          Le marché agricole
        </h2>
        <p className="mt-1 text-base text-doux">Annonces d'exemple</p>
        {/* Grille : 2 colonnes sur téléphone, 4 colonnes à partir d'un écran moyen */}
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* map : pour chaque annonce de la liste, on affiche une carte.
              "key" aide React à reconnaître chaque carte. */}
          {annoncesExemple.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))}
        </div>
      </section>
    </div>
  );
}
