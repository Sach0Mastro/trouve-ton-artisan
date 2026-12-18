import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Accueil from "./pages/Accueil";
import ListeArtisans from "./pages/ListeArtisans";
import FicheArtisan from "./pages/FicheArtisan";
import PageEnConstruction from "./pages/PageEnConstruction";
import PageNonTrouvee from "./pages/PageNonTrouvee";

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="container py-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/categorie/:id" element={<ListeArtisans />} />
            <Route path="/recherche" element={<ListeArtisans />} />
            <Route path="/artisan/:id" element={<FicheArtisan />} />
            <Route path="/mentions-legales" element={<PageEnConstruction />} />
            <Route
              path="/donnees-personnelles"
              element={<PageEnConstruction />}
            />
            <Route path="/accessibilite" element={<PageEnConstruction />} />
            <Route path="/cookies" element={<PageEnConstruction />} />
            <Route path="*" element={<PageNonTrouvee />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
