// annoncesExemple.js : FAUSSES données pour construire l'interface en attendant l'API.
// Elles ont la même forme que les réponses prévues dans docs/api.md.
// ATTENTION : prix, lieux et noms sont des EXEMPLES, pas de vraies données de marché.
export const annoncesExemple = [
  {
    id: 1,
    titre: "Maïs jaune",
    categorie: { code: "cereales", nom: "Céréales" },
    prix: 350,
    unite: "kg",
    lieu: "Kara",
    statut: "disponible",
    photo_principale: "/images/exemples/mais-jaune.webp",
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
    photo_principale: "/images/exemples/tomates.webp",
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
    photo_principale: "/images/exemples/igname.webp",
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
    photo_principale: "/images/exemples/poulets.webp",
    vendeur: { id: 4, nom: "[Nom du vendeur]", profil: "eleveur" },
  },
  {
    id: 5,
    titre: "Mangues",
    categorie: { code: "fruits", nom: "Fruits" },
    prix: 500,
    unite: "kg", 

    lieu: "Atakpamé",
    statut: "disponible",
    photo_principale: "/images/exemples/mangues.webp",
    vendeur: { id: 5, nom: "[Nom du vendeur]", profil: "producteur" },
  },
  {
    id: 6,
    titre: "Tilapia frais",
    categorie: { code: "pisciculture", nom: "Pisciculture" },
    prix: 2000,
    unite: "kg",
    lieu: "Lomé",
    statut: "disponible",
    photo_principale: "/images/exemples/tilapia-frais.webp",
    vendeur: { id: 6, nom: "[Nom du vendeur]", profil: "pisciculteur" },
  },
  {
    id: 7,
    titre: "Riz local",
    categorie: { code: "cereales", nom: "Céréales" },
    prix: 650,
    unite: "kg",
    lieu: "Kara",
    statut: "disponible",
    photo_principale: "/images/exemples/riz-local.webp",
    vendeur: { id: 7, nom: "[Nom du vendeur]", profil: "cooperative" },
  },
  {
    id: 8,
    titre: "Engrais NPK",
    categorie: { code: "intrants", nom: "Intrants agricoles" },
    prix: 25000,
    unite: "sac",
    lieu: "Kara",
    statut: "sur_commande",
    photo_principale: "/images/exemples/engrais-npk.webp",
    vendeur: { id: 8, nom: "[Nom du vendeur]", profil: "fournisseur" },
  },
];

// trouverAnnonce : cherche UNE annonce par son numéro et ajoute les détails qui manquent.
// Entrée : "id" (un nombre). Sortie : l'annonce complète, ou null si elle n'existe pas.
// Plus tard, cette fonction sera remplacée par un appel à l'API : GET /annonces/{id}
export function trouverAnnonce(id) {
  // find : cherche la première annonce dont le numéro correspond
  const annonce = annoncesExemple.find((a) => a.id === id);
  if (!annonce) return null;
  return {
    // Détails par défaut (entre crochets = à remplacer par de vraies données)
    description: "[Description écrite par le vendeur]",
    quantite_disponible: "[x] " + annonce.unite,
    quantite_minimum: "[x] " + annonce.unite,
    mode_livraison: "À convenir avec le vendeur",
    // "...annonce" recopie les vraies valeurs de l'annonce par-dessus les valeurs par défaut
    ...annonce,
  };
}

// annoncesDuVendeur : toutes les annonces d'UN vendeur.
// Entrée : "idVendeur" (un nombre). Sortie : une liste d'annonces.
// Plus tard : GET /annonces?vendeur={id}
export function annoncesDuVendeur(idVendeur) {
  // filter : garde seulement les annonces dont le vendeur a ce numéro
  return annoncesExemple.filter((a) => a.vendeur.id === idVendeur);
}

// trouverVendeur : les informations publiques d'UN vendeur.
// Entrée : "idVendeur". Sortie : l'objet vendeur, ou null s'il n'a aucune annonce.
// Plus tard : GET /vendeurs/{id}
export function trouverVendeur(idVendeur) {
  const annonces = annoncesDuVendeur(idVendeur);
  if (annonces.length === 0) return null;
  const premiere = annonces[0];
  return {
    // Valeurs par défaut (entre crochets = à remplacer par de vraies données)
    zone_de_vente: "[Zones de vente]",
    description: "[Présentation écrite par le vendeur]",
    date_inscription: "[date]",
    // Les vraies valeurs du vendeur (id, nom, profil) passent par-dessus
    ...premiere.vendeur,
    ville: premiere.lieu,
    nombre_annonces: annonces.length,
  };
}
