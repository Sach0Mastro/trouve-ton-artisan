// Adresse de l'API (définie dans le fichier .env)
const API_URL = import.meta.env.VITE_API_URL;

// Récupère la liste des catégories
export async function getCategories() {
  const reponse = await fetch(`${API_URL}/categories`);
  if (!reponse.ok) {
    throw new Error("Impossible de charger les catégories");
  }
  return reponse.json();
}

// Récupère les 3 artisans du mois
export async function getTopArtisans() {
  const reponse = await fetch(`${API_URL}/artisans/top`);
  if (!reponse.ok) {
    throw new Error("Impossible de charger les artisans du mois");
  }
  return reponse.json();
}
