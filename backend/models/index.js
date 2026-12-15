const Categorie = require("./Categorie");
const Specialite = require("./Specialite");
const Artisan = require("./Artisan");

// Une catégorie contient plusieurs spécialités
Categorie.hasMany(Specialite, {
  foreignKey: "id_categorie",
  as: "specialites",
});
// Une speciliaté appartient à une seule catégorie
Specialite.belongsTo(Categorie, {
  foreignKey: "id_categorie",
  as: "categorie",
});

// Une spécialité est exercée par plusieurs artisans
Specialite.hasMany(Artisan, { foreignKey: "id_specialite", as: "artisans" });
// un artisan exerce une seule spécialité
Artisan.belongsTo(Specialite, {
  foreignKey: "id_specialite",
  as: "specialite",
});

module.exports = { Categorie, Specialite, Artisan };
