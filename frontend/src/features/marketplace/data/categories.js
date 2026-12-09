// categories.js : la liste des 7 catégories du marché.
// "code" sert au programme, "nom" s'affiche à l'écran.
// Ces codes sont les mêmes que dans docs/api.md.
export const categories = [
  { code: "cereales", nom: "Céréales" },
  { code: "fruits", nom: "Fruits" },
  { code: "legumes", nom: "Légumes" },
  { code: "tubercules", nom: "Tubercules" },
  { code: "elevage", nom: "Élevage" },
  { code: "pisciculture", nom: "Pisciculture" },
  { code: "intrants", nom: "Intrants agricoles" },
];

// Couleur de fond du bloc "photo" de chaque catégorie, en attendant les vraies photos.
// Les classes sont écrites en entier pour que Tailwind les reconnaisse.
export const fondsPhoto = {
  cereales: "bg-[#F1D98A]",
  fruits: "bg-[#F6C79B]",
  legumes: "bg-[#B5D8AB]",
  tubercules: "bg-[#DDBF98]",
  elevage: "bg-[#EBC9AE]",
  pisciculture: "bg-[#B4D3E3]",
  intrants: "bg-[#CFCDB8]",
};
