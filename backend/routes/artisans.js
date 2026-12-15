const express = require("express");
const { Artisan, Specialite, Categorie } = require("../models");
const { Op } = require("sequelize");

const router = express.Router();

// Données liées à inclure : spécialité + catégorie
const includeSpecialite = {
  model: Specialite,
  as: "specialite",
  include: { model: Categorie, as: "categorie" },
};

// GET /api/artisans : liste des artisans
// Filtres possibles : ?categorie=2 et/ou ?recherche=pain
router.get("/", async (req, res) => {
  const { categorie, recherche } = req.query;

  // Conditions sur l'artisan (recherche par nom)
  const whereArtisan = {};
  if (recherche) {
    // Sécurité : on limite la longueur de la recherche
    if (recherche.length > 100) {
      return res.status(400).json({ message: "Recherche trop longue" });
    }
    whereArtisan.nom = { [Op.like]: `%${recherche}%` };
  }

  // Conditions sur la spécialité (filtre par catégorie)
  const whereSpecialite = {};
  if (categorie) {
    const idCategorie = Number(categorie);
    if (!Number.isInteger(idCategorie) || idCategorie <= 0) {
      return res.status(400).json({ message: "Catégorie invalide" });
    }
    whereSpecialite.id_categorie = idCategorie;
  }

  try {
    const artisans = await Artisan.findAll({
      where: whereArtisan,
      include: { ...includeSpecialite, where: whereSpecialite },
      order: [["nom", "ASC"]],
    });
    res.json(artisans);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// GET /api/artisans/top : les 3 artisans du mois
router.get("/top", async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      where: { top: true },
      include: includeSpecialite,
      order: [["note", "DESC"]],
      limit: 3,
    });
    res.json(artisans);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// GET /api/artisans/:id : la fiche d'un artisan
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  // Sécurité : l'id doit être un nombre entier positif
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Identifiant invalide" });
  }

  try {
    const artisan = await Artisan.findByPk(id, { include: includeSpecialite });

    if (!artisan) {
      return res.status(404).json({ message: "Artisan introuvable" });
    }

    res.json(artisan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
