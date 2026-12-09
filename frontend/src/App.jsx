// App.jsx : relie chaque adresse à sa page.
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./features/accueil/pages/HomePage";
import MarketplacePage from "./features/marketplace/pages/MarketplacePage";
import AnnonceDetailPage from "./features/marketplace/pages/AnnonceDetailPage";
import VendeurPage from "./features/marketplace/pages/VendeurPage";

export default function App() {
  return (
    <Routes>
      {/* Toutes les pages à l'intérieur utilisent le cadre MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/marche" element={<MarketplacePage />} />
        <Route path="/marche/:id" element={<AnnonceDetailPage />} />
        {/* Nouvelle adresse : le profil d'un vendeur, par exemple /vendeurs/2 */}
        <Route path="/vendeurs/:id" element={<VendeurPage />} />
      </Route>
    </Routes>
  );
}
