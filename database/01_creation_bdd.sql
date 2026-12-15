-- Script de la création de la base Trouve ton artisan 

DROP DATABASE IF EXISTS trouve_ton_artisan;
CREATE DATABASE trouve_ton_artisan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE trouve_ton_artisan;

-- table des catégories
CREATE TABLE categorie (
    id_categorie INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    PRIMARY KEY (id_categorie),
    UNIQUE (nom)
) ENGINE=InnoDB;

-- table des spécialités
CREATE TABLE specialite (
    id_specialite INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    id_categorie INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_specialite),
    UNIQUE (nom),
    FOREIGN KEY (id_categorie) REFERENCES categorie (id_categorie)
) ENGINE=InnoDB;

-- table des artisans
CREATE TABLE artisan (
    id_artisan INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    note DECIMAL(2,1) NOT NULL,
    ville VARCHAR(100) NOT NULL,
    a_propos TEXT NOT NULL,
    email VARCHAR(150) NOT NULL,
    site_web VARCHAR(255) NULL,
    top BOOLEAN NOT NULL DEFAULT FALSE,
    id_specialite INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_artisan),
    UNIQUE (email),
    CHECK (note BETWEEN 0 AND 5),
    FOREIGN KEY (id_specialite) REFERENCES specialite (id_specialite)
) ENGINE=InnoDB;