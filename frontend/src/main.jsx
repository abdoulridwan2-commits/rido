// main.jsx : point de départ du site. Il affiche l'application dans la page web.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // active la navigation par adresse
import "@fontsource-variable/bricolage-grotesque"; // police des titres
import "@fontsource-variable/source-sans-3"; // police du texte courant
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter doit entourer l'application pour que la navigation marche */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
