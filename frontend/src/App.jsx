// App.jsx : relie chaque adresse à sa page.
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./features/accueil/pages/HomePage";
import MarketplacePage from "./features/marketplace/pages/MarketplacePage";

export default function App() {
  return (
    <Routes>
      {/* Toutes les pages à l'intérieur utilisent le cadre MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/marche" element={<MarketplacePage />} />
      </Route>
    </Routes>
  );
}
