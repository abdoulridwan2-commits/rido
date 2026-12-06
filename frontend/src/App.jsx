// App.jsx : page de test pour vérifier que Tailwind fonctionne.
// Ce composant ne reçoit rien (pas de props) et affiche une carte au centre de l'écran.
export default function App() {
  return (
    // Grand bloc plein écran, fond crème, qui centre son contenu
    <div className="min-h-screen bg-[#F7F2E7] flex items-center justify-center p-6">
      {/* Carte blanche aux coins arrondis, avec une ombre */}
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-[#0F2E1C]">rido</h1>
        <p className="mt-2 text-lg text-gray-600">Tailwind fonctionne.</p>
        {/* Bouton vert, assez haut (48 px) pour être facile à toucher au doigt */}
        <button className="mt-6 min-h-12 px-6 rounded-xl bg-[#1F6B3A] text-white font-bold">
          Commencer
        </button>
      </div>
    </div>
  );
}
