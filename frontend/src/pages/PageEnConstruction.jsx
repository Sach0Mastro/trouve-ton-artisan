import { Link, useLocation } from "react-router-dom";

// Titre de chaque page légale selon son adresse
const titres = {
  "/mentions-legales": "Mentions légales",
  "/donnees-personnelles": "Données personnelles",
  "/accessibilite": "Accessibilité",
  "/cookies": "Cookies",
};

function PageEnConstruction() {
  const { pathname } = useLocation();
  const titre = titres[pathname] || "Page en construction";

  return (
    <section className="text-center py-5" aria-labelledby="titre-page">
      {/* SEO */}
      <title>{`${titre} | Trouve ton artisan`}</title>
      <meta
        name="description"
        content={`${titre} du site Trouve ton artisan de la région Auvergne-Rhône-Alpes.`}
      />

      <h1 id="titre-page" className="mb-3">
        {titre}
      </h1>

      <p className="mb-4">
        Page en construction. Son contenu sera bientôt disponible.
      </p>

      <Link to="/" className="btn btn-primary">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default PageEnConstruction;
