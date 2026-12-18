import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container py-4">
        <div className="row g-4">
          {/* Pages légales */}
          <nav className="col-12 col-md-6" aria-label="Pages légales">
            <ul className="list-unstyled mb-0">
              <li>
                <Link to="/mentions-legales">Mentions légales</Link>
              </li>
              <li>
                <Link to="/donnees-personnelles">Données personnelles</Link>
              </li>
              <li>
                <Link to="/accessibilite">Accessibilité</Link>
              </li>
              <li>
                <Link to="/cookies">Cookies</Link>
              </li>
            </ul>
          </nav>

          {/* Adresse de l'antenne */}
          <address className="col-12 col-md-6 text-md-end mb-0">
            <strong>Antenne de Lyon</strong>
            <br />
            101 cours Charlemagne
            <br />
            CS 20033
            <br />
            69269 LYON CEDEX 02
            <br />
            France
            <br />
            <a href="tel:+33426734000">+33 (0)4 26 73 40 00</a>
          </address>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
