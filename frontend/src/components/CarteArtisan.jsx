import { Link } from "react-router-dom";
import Etoiles from "./Etoiles";

function CarteArtisan({ artisan }) {
  return (
    <article className="card carte-artisan h-100">
      <div className="card-body">
        <h3 className="h5 card-title">
          <Link
            to={`/artisan/${artisan.id_artisan}`}
            className="stretched-link"
          >
            {artisan.nom}
          </Link>
        </h3>
        <Etoiles note={artisan.note} />
        <p className="mb-1 mt-2">{artisan.specialite.nom}</p>
        <p className="mb-0 text-muted">{artisan.ville}</p>
      </div>
    </article>
  );
}

export default CarteArtisan;
