// profils.js : les 8 profils proposés à l'inscription.
// "code" est envoyé au back-end (mêmes codes que dans docs/api.md).
// "libelle" et "description" s'affichent à l'écran.
export const profils = [
  { code: "producteur", libelle: "Producteur", description: "Cultures" },
  { code: "eleveur", libelle: "Éleveur", description: "Animaux" },
  {
    code: "pisciculteur",
    libelle: "Pisciculteur",
    description: "Poissons, bassins",
  },
  {
    code: "cooperative",
    libelle: "Coopérative",
    description: "Groupe de producteurs",
  },
  {
    code: "acheteur",
    libelle: "Acheteur",
    description: "Je cherche des produits",
  },
  {
    code: "fournisseur",
    libelle: "Fournisseur",
    description: "Intrants, matériel",
  },
  {
    code: "transformateur",
    libelle: "Transformateur",
    description: "Je transforme",
  },
  {
    code: "autre",
    libelle: "Autre",
    description: "Expert, banque, transport…",
  },
];
