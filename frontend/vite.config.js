import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // AJOUT 1 : on importe le plugin Tailwind

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // AJOUT 2 : on active le plugin Tailwind
  ],
});
