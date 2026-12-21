import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import CarteArtisan from "../components/CarteArtisan";
import { getArtisans } from "../services/api";

function ListeArtisans() {
  // /categorie/:id → on lit l'id dans l'adresse
  const { id } = useParams();
  // /recherche?nom=... → on lit le nom recherché
  const [searchParams] = useSearchParams();
  const nom = searchParams.get("nom");

  const [artisans, setArtisans] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  // On recharge la liste à chaque changement de catégorie ou de recherche
  useEffect(() => {
    let annule = false;

    getArtisans({ categorie: id, recherche: nom })
      .then((data) => {
        if (!annule) {
          setArtisans(data);
          setErreur("");
        }
      })
      .catch(() => {
        if (!annule) {
          setErreur("La liste des artisans n'a pas pu être chargée.");
        }
      })
      .finally(() => {
        if (!annule) {
          setChargement(false);
        }
      });

    // Si on change de page avant la réponse, on ignore l'ancienne réponse
    return () => {
      annule = true;
    };
  }, [id, nom]);

  // Titre de la page
  let titre = "Nos artisans";
  if (nom) {
    titre = `Résultats pour « ${nom} »`;
  } else if (artisans.length > 0) {
    titre = artisans[0].specialite.categorie.nom;
  }

  return (
    <section aria-labelledby="titre-liste">
      {/* SEO */}
      <title>{`${titre} | Trouve ton artisan`}</title>
      <meta
        name="description"
        content={`${titre} : la liste des artisans de la région Auvergne-Rhône-Alpes, avec leur note, leur spécialité et leur ville.`}
      />

      <h1 id="titre-liste" className="mb-4">
        {titre}
      </h1>

      {chargement && <p>Chargement…</p>}

      {erreur && (
        <p className="text-danger" role="alert">
          {erreur}
        </p>
      )}

      {!chargement && !erreur && artisans.length === 0 && (
        <p>Aucun artisan ne correspond à votre recherche.</p>
      )}

      <div className="row g-4">
        {artisans.map((artisan) => (
          <div key={artisan.id_artisan} className="col-12 col-md-6 col-lg-4">
            <CarteArtisan artisan={artisan} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ListeArtisans;
