const express = require("express");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");
const transporter = require("../config/mailer");
const { Artisan } = require("../models");

const router = express.Router();

// Sécurité : 5 messages maximum par visiteur toutes les 15 minutes
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { message: "Trop de messages envoyés, réessayez plus tard" },
});

// Vérifie le format d'un email
const emailValide = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// POST /api/contact : envoie un email à l'artisan
router.post("/", contactLimiter, async (req, res) => {
  const { id_artisan, nom, email, objet, message } = req.body;

  // Sécurité : validation de tous les champs
  const id = Number(id_artisan);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Artisan invalide" });
  }
  if (!nom || !email || !objet || !message) {
    return res
      .status(400)
      .json({ message: "Tous les champs sont obligatoires" });
  }
  if (nom.length > 100 || objet.length > 150 || message.length > 2000) {
    return res.status(400).json({ message: "Un des champs est trop long" });
  }
  if (!emailValide(email)) {
    return res.status(400).json({ message: "Adresse email invalide" });
  }

  try {
    // On récupère l'email de l'artisan dans la base
    const artisan = await Artisan.findByPk(id);
    if (!artisan) {
      return res.status(404).json({ message: "Artisan introuvable" });
    }

    // Envoi de l'email
    const info = await transporter.sendMail({
      from: '"Trouve ton artisan" <no-reply@trouve-ton-artisan.fr>',
      to: artisan.email,
      replyTo: email,
      subject: `[Trouve ton artisan] ${objet}`,
      text: `Message de ${nom} (${email}) :\n\n${message}`,
    });

    // En développement : lien pour voir l'email dans Ethereal
    console.log("Aperçu de l'email :", nodemailer.getTestMessageUrl(info));

    res.json({ message: "Votre message a bien été envoyé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors de l'envoi du message" });
  }
});

module.exports = router;
