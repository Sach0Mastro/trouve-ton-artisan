import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Etoiles from "../components/Etoiles";
import FormulaireContact from "../components/FormulaireContact";
import PageNonTrouvee from "./PageNonTrouvee";
import imageArtisan from "../assets/artisan.svg";
import { getArtisan } from "../services/api";

function FicheArtisan() {
  const { id } = useParams();

  // undefined = en cours de chargement, null = introuvable
  const [artisan, setArtisan] = useState(undefined);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    let annule = false;

    getArtisan(id)
      .then((data) => {
        if (!annule) setArtisan(data);
      })
      .catch(() => {
        if (!annule)
          setErreur("La fiche de l'artisan n'a pas pu être chargée.");
      });

    return () => {
      annule = true;
    };
  }, [id]);

  // Cas 1 : erreur de chargement
  if (erreur) {
    return (
      <p className="text-danger" role="alert">
        {erreur}
      </p>
    );
  }

  // Cas 2 : chargement en cours
  if (artisan === undefined) {
    return <p>Chargement…</p>;
  }

  // Cas 3 : l'artisan n'existe pas → page 404
  if (artisan === null) {
    return <PageNonTrouvee />;
  }

  // Cas 4 : on affiche la fiche
  return (
    <article className="fiche-artisan">
      {/* SEO */}
      <title>{`${artisan.nom} - ${artisan.specialite.nom} à ${artisan.ville} | Trouve ton artisan`}</title>
      <meta
        name="description"
        content={`${artisan.nom}, ${artisan.specialite.nom.toLowerCase()} à ${artisan.ville}. Consultez sa fiche et contactez-le directement.`}
      />

      <div className="row g-4 align-items-center mb-5">
        <div className="col-12 col-md-4">
          <img src={imageArtisan} alt="" className="img-fluid rounded" />
        </div>

        <div className="col-12 col-md-8">
          <h1 className="mb-2">{artisan.nom}</h1>
          <Etoiles note={artisan.note} />
          <p className="mt-3 mb-1 fs-5">{artisan.specialite.nom}</p>
          <p className="text-muted mb-3">{artisan.ville}</p>

          {artisan.site_web && (
            <a
              href={artisan.site_web}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary"
            >
              Visiter le site web
              <span className="visually-hidden"> (nouvel onglet)</span>
            </a>
          )}
        </div>
      </div>

      <section className="mb-5" aria-labelledby="titre-a-propos">
        <h2 id="titre-a-propos">À propos</h2>
        <p>{artisan.a_propos}</p>
      </section>

      {/* Formulaire de contact */}
      <section aria-labelledby="titre-contact">
        <h2 id="titre-contact">Contacter l'artisan</h2>
        <FormulaireContact idArtisan={artisan.id_artisan} />
      </section>
    </article>
  );
}

export default FicheArtisan;
