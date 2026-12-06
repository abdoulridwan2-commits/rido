// App.jsx : page d'essai pour vérifier que la palette de rido fonctionne.
export default function App() {
  return (
    // Fond crème qui occupe tout l'écran, contenu centré
    <div className="min-h-screen bg-creme flex items-center justify-center p-6">
      {/* Carte blanche, coins arrondis, ombre */}
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-nuit">rido</h1>
        <p className="mt-2 text-lg text-doux">Notre palette fonctionne.</p>
        {/* Bouton vert feuille */}
        <button className="mt-6 min-h-12 px-6 rounded-xl bg-feuille text-white font-bold">
          Commencer
        </button>
        {/* Six pastilles : une par couleur de la palette */}
        <div className="mt-6 flex justify-center gap-2">
          <span className="size-8 rounded-full bg-feuille"></span>
          <span className="size-8 rounded-full bg-nuit"></span>
          <span className="size-8 rounded-full bg-laterite"></span>
          <span className="size-8 rounded-full bg-soleil"></span>
          <span className="size-8 rounded-full bg-pluie"></span>
          <span className="size-8 rounded-full bg-sable"></span>
        </div>
      </div>
    </div>
  );
}
