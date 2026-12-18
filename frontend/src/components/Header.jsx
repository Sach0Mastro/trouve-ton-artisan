import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import { getCategories } from "../services/api";

function Header() {
  // Liste des catégories reçue de l'API
  const [categories, setCategories] = useState([]);
  // Texte tapé dans la barre de recherche
  const [recherche, setRecherche] = useState("");

  const navigate = useNavigate();

  // Au chargement du header : on demande les catégories à l'API
  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  // Quand on valide la recherche
  const handleSubmit = (e) => {
    e.preventDefault();
    const texte = recherche.trim();
    if (texte) {
      navigate(`/recherche?nom=${encodeURIComponent(texte)}`);
    }
  };

  return (
    <header className="header">
      <div className="container py-3">
        <div className="row align-items-center g-3">
          {/* Logo */}
          <div className="col-12 col-lg-3 text-center text-lg-start">
            <Link to="/">
              <img
                src={logo}
                alt="Trouve ton artisan - retour à l'accueil"
                className="header-logo"
              />
            </Link>
          </div>

          {/* Menu des catégories (depuis la base de données) */}
          <nav className="col-12 col-lg-5" aria-label="Catégories d'artisans">
            <ul className="nav justify-content-center">
              {categories.map((categorie) => (
                <li className="nav-item" key={categorie.id_categorie}>
                  <Link
                    className="nav-link"
                    to={`/categorie/${categorie.id_categorie}`}
                  >
                    {categorie.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Barre de recherche */}
          <div className="col-12 col-lg-4">
            <form role="search" onSubmit={handleSubmit}>
              <label htmlFor="recherche" className="visually-hidden">
                Rechercher un artisan par son nom
              </label>
              <input
                id="recherche"
                type="search"
                className="form-control"
                placeholder="Rechercher un artisan"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
              />
            </form>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
