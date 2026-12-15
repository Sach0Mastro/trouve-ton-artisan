// Charge les variables du fichier .env
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const sequelize = require("./config/database");
const artisanRoutes = require("./routes/artisans");
const categorieRoutes = require("./routes/categories");
const contactRoutes = require("./routes/contact");

const app = express();

// Sécurité : en-tête HTTP protégés
app.use(helmet());

// Sécurité : seul le site React a le droit d'appeler l'API
app.use(cors({ origin: process.env.FRONT_URL }));

// Permet de lire le JSON envoyé par le site (formulaire de contact)
app.use(express.json());

// Route de test
app.get("/api", (req, res) => {
  res.json({ message: "L'API trouve ton artisan fonctionne" });
});

// Routes des artisans
app.use("/api/artisans", artisanRoutes);
app.use("/api/categories", categorieRoutes);
app.use("/api/contact", contactRoutes);

// Test de la connexion à la base de données
sequelize
  .authenticate()
  .then(() => console.log("Connexion à MySQL réussie"))
  .catch((err) => console.error("Erreur de connexion à MySQL :", err.message));

// démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API lancée sur http://localhost:${PORT}`);
});
