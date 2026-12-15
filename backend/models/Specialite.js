const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// Modèle de la table "specialite"
const Specialite = sequelize.define(
  "Specialite",
  {
    id_specialite: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
    },
    nom: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    id_categorie: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
  },
  {
    tableName: "specialite",
    timestamps: false,
  },
);

module.exports = Specialite;
