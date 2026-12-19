import { useState } from "react";
import { envoyerMessage } from "../services/api";

const formulaireVide = { nom: "", email: "", objet: "", message: "" };

function FormulaireContact({ idArtisan }) {
  // Valeurs des 4 champs
  const [champs, setChamps] = useState(formulaireVide);
  // "" | "envoi" | "succes" | "erreur"
  const [statut, setStatut] = useState("");
  const [retour, setRetour] = useState("");

  // Met à jour le champ modifié
  const handleChange = (e) => {
    const { name, value } = e.target;
    setChamps({ ...champs, [name]: value });
  };

  // Envoi du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatut("envoi");
    setRetour("");

    try {
      const resultat = await envoyerMessage({
        id_artisan: idArtisan,
        ...champs,
      });
      setStatut("succes");
      setRetour(resultat.message);
      setChamps(formulaireVide);
    } catch (err) {
      setStatut("erreur");
      setRetour(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate={false}>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label htmlFor="nom" className="form-label">
            Nom
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            className="form-control"
            value={champs.nom}
            onChange={handleChange}
            required
            maxLength={100}
            autoComplete="name"
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            value={champs.email}
            onChange={handleChange}
            required
            maxLength={150}
            autoComplete="email"
          />
        </div>

        <div className="col-12">
          <label htmlFor="objet" className="form-label">
            Objet
          </label>
          <input
            id="objet"
            name="objet"
            type="text"
            className="form-control"
            value={champs.objet}
            onChange={handleChange}
            required
            maxLength={150}
          />
        </div>

        <div className="col-12">
          <label htmlFor="message" className="form-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="6"
            className="form-control"
            value={champs.message}
            onChange={handleChange}
            required
            maxLength={2000}
          />
        </div>

        <div className="col-12">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={statut === "envoi"}
          >
            {statut === "envoi" ? "Envoi en cours…" : "Envoyer"}
          </button>
        </div>
      </div>

      {statut === "succes" && (
        <p className="alert alert-success mt-3" role="status">
          {retour}
        </p>
      )}

      {statut === "erreur" && (
        <p className="alert alert-danger mt-3" role="alert">
          {retour}
        </p>
      )}
    </form>
  );
}

export default FormulaireContact;
