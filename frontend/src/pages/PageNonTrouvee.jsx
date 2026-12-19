import { Link } from "react-router-dom";
import image404 from "../assets/page-404.svg";

function PageNonTrouvee() {
  return (
    <section className="text-center py-4" aria-labelledby="titre-404">
      {/* SEO */}
      <title>Page non trouvée | Trouve ton artisan</title>
      <meta name="robots" content="noindex" />

      <img
        src={image404}
        alt="Erreur 404 : page introuvable"
        className="img-fluid mb-4"
        style={{ maxWidth: "400px" }}
      />

      <h1 id="titre-404" className="mb-3">
        Page non trouvée
      </h1>

      <p className="mb-4">
        La page que vous avez demandée n'existe pas ou a été déplacée.
      </p>

      <Link to="/" className="btn btn-primary">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default PageNonTrouvee;
