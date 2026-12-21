// Charge les variables du fichier .env
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const sequelize = require("./config/database");
const artisanRoutes = require("./routes/artisans");
const categorieRoutes = require("./routes/categories");
const contactRoutes = require("./routes/contact");

const app = express();

// Sécurité : en-têtes HTTP protégés
app.use(helmet());

// Sécurité : seul le site React a le droit d'appeler l'API, en GET ou POST
app.use(
  cors({
    origin: process.env.FRONT_URL,
    methods: ["GET", "POST"],
  }),
);

// Sécurité : 200 requêtes maximum par visiteur toutes les 15 minutes
const limiteGlobale = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  message: { message: "Trop de requêtes, réessayez plus tard" },
});
app.use("/api", limiteGlobale);

// Lecture du JSON envoyé par le site, limité à 10 Ko
app.use(express.json({ limit: "10kb" }));

// Route de test
app.get("/api", (req, res) => {
  res.json({ message: "L'API trouve ton artisan fonctionne" });
});

// Routes de l'API
app.use("/api/artisans", artisanRoutes);
app.use("/api/categories", categorieRoutes);
app.use("/api/contact", contactRoutes);

// Adresse inconnue → 404
app.use((req, res) => {
  res.status(404).json({ message: "Ressource introuvable" });
});

// Sécurité : gestion des erreurs sans révéler de détails techniques
app.use((err, req, res, next) => {
  console.error(err);
  const statut = err.status || 500;
  res.status(statut).json({
    message: statut === 500 ? "Erreur serveur" : "Requête invalide",
  });
});

// Test de la connexion à la base de données
sequelize
  .authenticate()
  .then(() => console.log("Connexion à MySQL réussie"))
  .catch((err) =>
    console.error("Erreur de connexion à MySQL :", err.name, err.message),
  );

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API lancée sur http://localhost:${PORT}`);
});
