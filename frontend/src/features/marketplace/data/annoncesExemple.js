// annoncesExemple.js : FAUSSES données pour construire l'interface en attendant l'API.
// Elles ont la même forme que les réponses prévues dans docs/api.md.
// ATTENTION : prix, lieux et noms sont des EXEMPLES, pas de vraies données de marché.

// "export const" rend cette liste utilisable depuis un autre fichier.
export const annoncesExemple = [
  {
    id: 1,
    titre: "Maïs jaune",
    categorie: { code: "cereales", nom: "Céréales" },
    prix: 350,
    unite: "kg",
    lieu: "Kara",
    statut: "disponible",
    photo_principale: null, // null = pas encore de vraie photo
    vendeur: { id: 1, nom: "[Nom du vendeur]", profil: "producteur" },
  },
  {
    id: 2,
    titre: "Tomates fraîches",
    categorie: { code: "legumes", nom: "Légumes" },
    prix: 800,
    unite: "kg",
    lieu: "Atakpamé",
    statut: "disponible",
    photo_principale: null,
    vendeur: { id: 2, nom: "[Nom du vendeur]", profil: "cooperative" },
  },
  {
    id: 3,
    titre: "Igname",
    categorie: { code: "tubercules", nom: "Tubercules" },
    prix: 600,
    unite: "kg",
    lieu: "Sokodé",
    statut: "disponible",
    photo_principale: null,
    vendeur: { id: 3, nom: "[Nom du vendeur]", profil: "producteur" },
  },
  {
    id: 4,
    titre: "Poulets locaux",
    categorie: { code: "elevage", nom: "Élevage" },
    prix: 4500,
    unite: "pièce",
    lieu: "Kara",
    statut: "disponible",
    photo_principale: null,
    vendeur: { id: 4, nom: "[Nom du vendeur]", profil: "eleveur" },
  },
];
