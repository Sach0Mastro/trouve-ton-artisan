require("dotenv").config();
const path = require("path");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const sequelize = require("./config/database");

const artisanRoutes = require("./routes/artisans");
const categorieRoutes = require("./routes/categories");
const contactRoutes = require("./routes/contact");

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: process.env.FRONT_URL, methods: ["GET", "POST"] }));

const limiteGlobale = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  message: { message: "Trop de requêtes, réessayez plus tard" },
});
app.use("/api", limiteGlobale);
app.use(express.json({ limit: "10kb" }));

app.get("/api", (req, res) =>
  res.json({ message: "L'API trouve ton artisan fonctionne" }),
);
app.use("/api/artisans", artisanRoutes);
app.use("/api/categories", categorieRoutes);
app.use("/api/contact", contactRoutes);

// NOUVEAU : envoyer le site React compilé
const dossierFront = path.join(__dirname, "../frontend/dist");
app.use(express.static(dossierFront));
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api")) {
    return res.sendFile(path.join(dossierFront, "index.html"));
  }
  next();
});

app.use((req, res) =>
  res.status(404).json({ message: "Ressource introuvable" }),
);

app.use((err, req, res, next) => {
  console.error(err);
  const statut = err.status || 500;
  res
    .status(statut)
    .json({ message: statut === 500 ? "Erreur serveur" : "Requête invalide" });
});

sequelize
  .authenticate()
  .then(() => console.log("Connexion à MySQL réussie"))
  .catch((err) =>
    console.error("Erreur de connexion à MySQL :", err.name, err.message),
  );

const PORT = process.env.PORT || 3000;
app.listen(PORT, process.env.IP, () =>
  console.log(`API lancée sur le port ${PORT}`),
);
