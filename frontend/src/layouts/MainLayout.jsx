// MainLayout.jsx : le "cadre" commun à toutes les pages.
// Il reçoit rien. Il affiche : l'en-tête, la page demandée (<Outlet />), puis le pied de page.
import { NavLink, Outlet } from "react-router-dom";

// Donne le style d'un lien du menu.
// NavLink nous dit si le lien correspond à la page actuelle (isActive).
function styleLien({ isActive }) {
  return isActive
    ? "font-bold text-feuille border-b-4 border-feuille py-2" // page actuelle : verte et soulignée
    : "font-semibold text-nuit py-2 hover:text-feuille"; // autres pages : devient verte au survol
}

export default function MainLayout() {
  return (
    // Colonne qui occupe tout l'écran : en-tête, contenu, pied de page
    <div className="min-h-screen flex flex-col bg-creme text-nuit">
      <header className="bg-white border-b border-sable">
        {/* Menu : largeur limitée et centrée, éléments alignés en ligne */}
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
          <span className="text-2xl font-bold text-nuit">rido</span>
          {/* "end" : le lien Accueil n'est actif que sur l'adresse exacte "/" */}
          <NavLink to="/" end className={styleLien}>
            Accueil
          </NavLink>
          <NavLink to="/connexion" className={styleLien}>
            Se connecter
          </NavLink>
          <NavLink to="/inscription" className={styleLien}>
            Créer un compte
          </NavLink>
          <NavLink to="/marche" className={styleLien}>
            Marché
          </NavLink>
        </nav>
      </header>

      {/* Zone principale : prend toute la place restante */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        {/* Outlet : c'est ici que s'affiche la page choisie par l'adresse */}
        <Outlet />
      </main>

      <footer className="border-t border-sable py-4 text-center text-base text-doux">
        rido · L'agriculture connectée
      </footer>
    </div>
  );
}
