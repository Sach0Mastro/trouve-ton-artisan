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

// Récupère les artisans, filtrés par catégorie et/ou par nom
export async function getArtisans({ categorie, recherche } = {}) {
  const params = new URLSearchParams();
  if (categorie) params.append("categorie", categorie);
  if (recherche) params.append("recherche", recherche);

  const reponse = await fetch(`${API_URL}/artisans?${params}`);
  if (!reponse.ok) {
    throw new Error("Impossible de charger les artisans");
  }
  return reponse.json();
}

// Récupère un artisan par son id (null s'il n'existe pas)
export async function getArtisan(id) {
  const reponse = await fetch(`${API_URL}/artisans/${id}`);
  if (reponse.status === 404 || reponse.status === 400) {
    return null;
  }
  if (!reponse.ok) {
    throw new Error("Impossible de charger l'artisan");
  }
  return reponse.json();
}

// Envoie le formulaire de contact à l'API
export async function envoyerMessage(donnees) {
  const reponse = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(donnees),
  });

  const resultat = await reponse.json();
  if (!reponse.ok) {
    throw new Error(resultat.message || "Erreur lors de l'envoi du message");
  }
  return resultat;
}
