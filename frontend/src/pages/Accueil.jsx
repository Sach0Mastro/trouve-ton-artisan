import { useEffect, useState } from "react";
import CarteArtisan from "../components/CarteArtisan";
import { getTopArtisans } from "../services/api";

// Les 4 étapes demandées par le brief
const etapes = [
  "Choisir la catégorie d'artisanat dans le menu.",
  "Choisir un artisan.",
  "Le contacter via le formulaire de contact.",
  "Une réponse sera apportée sous 48h.",
];

function Accueil() {
  const [artisans, setArtisans] = useState([]);
  const [erreur, setErreur] = useState("");

  // Au chargement : on demande les 3 artisans du mois à l'API
  useEffect(() => {
    getTopArtisans()
      .then((data) => setArtisans(data))
      .catch(() =>
        setErreur("Les artisans du mois n'ont pas pu être chargés."),
      );
  }, []);

  return (
    <>
      {/* SEO */}
      <title>Trouve ton artisan | Artisans d'Auvergne-Rhône-Alpes</title>
      <meta
        name="description"
        content="Trouvez et contactez un artisan de la région Auvergne-Rhône-Alpes en 4 étapes. Découvrez les artisans du mois."
      />
      {/* Comment trouver mon artisan ? */}
      <section className="mb-5" aria-labelledby="titre-etapes">
        <h1 id="titre-etapes" className="mb-4">
          Comment trouver mon artisan ?
        </h1>

        <ol className="row g-4 list-unstyled">
          {etapes.map((texte, index) => (
            <li key={index} className="col-12 col-md-6 col-lg-3">
              <div className="etape h-100">
                <span className="etape-numero" aria-hidden="true">
                  {index + 1}
                </span>
                <p className="mb-0">
                  <span className="visually-hidden">Étape {index + 1} : </span>
                  {texte}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Les artisans du mois */}
      <section aria-labelledby="titre-top">
        <h2 id="titre-top" className="mb-4">
          Les artisans du mois
        </h2>

        {erreur && (
          <p className="text-danger" role="alert">
            {erreur}
          </p>
        )}

        <div className="row g-4">
          {artisans.map((artisan) => (
            <div key={artisan.id_artisan} className="col-12 col-md-4">
              <CarteArtisan artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Accueil;
