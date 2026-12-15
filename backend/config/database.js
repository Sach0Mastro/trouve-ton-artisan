const { Sequelize } = require("sequelize");

// Connexion à MySQL avec les informations du fichier .env
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_USER,
    dialect: "mysql",
    logging: false,
    dialectOptions: { decimalNumbers: true },
  },
);

module.exports = sequelize;
