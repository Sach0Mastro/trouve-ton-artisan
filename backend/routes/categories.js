const express = require("express");
const { Categorie } = require("../models");

const router = express.Router();

// GET /api/categories : liste des catégories (pour le menu)
router.get("/", async (req, res) => {
  try {
    const categories = await Categorie.findAll({
      order: [["nom", "ASC"]],
    });
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
