// useDebounce.js : un "retardateur" de valeur.
// Entrées : une valeur qui change vite (ce que l'utilisateur tape) et un délai en millisecondes.
// Sortie : la même valeur, mais qui ne change qu'après `delai` ms sans nouvelle modification.
// Exemple : l'utilisateur tape "m", "ma", "mai", "mais" en 1 seconde : la valeur retardée
//           reste l'ancienne pendant la frappe, puis devient "mais" une seule fois à la fin.
import { useEffect, useState } from "react";

export default function useDebounce(valeur, delai = 400) {
  const [valeurRetardee, setValeurRetardee] = useState(valeur);

  useEffect(() => {
    // On lance un minuteur : dans `delai` ms, on mettra à jour la valeur retardée
    const minuteur = setTimeout(() => setValeurRetardee(valeur), delai);
    // Si la valeur change avant la fin du minuteur, on l'annule et on en recommence un
    return () => clearTimeout(minuteur);
  }, [valeur, delai]);

  return valeurRetardee;
}
