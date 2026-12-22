# Trouve ton artisan

Plateforme de la région **Auvergne-Rhône-Alpes** permettant aux particuliers de trouver un artisan par catégorie ou par nom, de consulter sa fiche et de le contacter via un formulaire.

Projet réalisé dans le cadre de la formation Développeur Web du CEF.

## Technologies

- **Front-end** : React 19, Vite, React Router, Bootstrap 5, Sass
- **Back-end** : Node.js, Express, Sequelize, Nodemailer
- **Base de données** : MySQL / MariaDB
- **Maquettes** : Figma

## Structure du projet

```
trouve-ton-artisan/
├── database/   Scripts SQL (création, alimentation, utilisateur de l'API)
├── backend/    API REST (Express + Sequelize)
└── frontend/   Site web (React + Vite)
```

## Prérequis

- [Node.js](https://nodejs.org/) version 20 ou supérieure (avec npm)
- Un serveur **MySQL** ou **MariaDB** (par exemple via [XAMPP](https://www.apachefriends.org/))
- [Git](https://git-scm.com/)

## Installation

### 1. Récupérer le projet

```bash
git clone https://github.com/Sach0Mastro/trouve-ton-artisan.git
cd trouve-ton-artisan
```

### 2. Créer la base de données

Exécuter, dans l'ordre, les scripts du dossier `database/` (par exemple dans l'onglet SQL de phpMyAdmin) :

1. `01_creation_bdd.sql` : crée la base et les tables
2. `02_alimentation_bdd.sql` : insère les catégories, spécialités et artisans
3. `03_utilisateur_api.sql` : crée l'utilisateur MySQL de l'API, **en lecture seule**
   (remplacer `MOT_DE_PASSE_A_CHANGER` par un mot de passe solide avant l'exécution)

### 3. Configurer et installer l'API

```bash
cd backend
npm install
```

Copier le fichier `.env.example` en `.env`, puis le compléter :

- `DB_PASSWORD` : le mot de passe choisi à l'étape 2 ;
- `SMTP_USER` et `SMTP_PASS` : les identifiants d'un serveur SMTP (un compte de test gratuit peut être créé sur [Ethereal](https://ethereal.email/)).

### 4. Configurer et installer le site

```bash
cd ../frontend
npm install
```

Copier le fichier `.env.example` en `.env` (la valeur par défaut convient en local).

## Lancement

Ouvrir **deux terminaux** :

**Terminal 1 : l'API**

```bash
cd backend
npm run dev
```

L'API est disponible sur http://localhost:3000/api

**Terminal 2 : le site**

```bash
cd frontend
npm run dev
```

Le site est disponible sur http://localhost:5173

## Routes de l'API

| Méthode | Route               | Description                                                 |
| ------- | ------------------- | ----------------------------------------------------------- |
| GET     | `/api/categories`   | Liste des catégories                                        |
| GET     | `/api/artisans`     | Liste des artisans (filtres `?categorie=` et `?recherche=`) |
| GET     | `/api/artisans/top` | Les 3 artisans du mois                                      |
| GET     | `/api/artisans/:id` | Fiche d'un artisan                                          |
| POST    | `/api/contact`      | Envoi d'un message à un artisan                             |

## Sécurité

- En-têtes HTTP sécurisés (Helmet)
- Accès à l'API limité au site (CORS, méthodes GET et POST uniquement)
- Limitation du nombre de requêtes (globale et sur le formulaire de contact)
- Validation des données côté navigateur et côté serveur
- Requêtes SQL protégées contre l'injection (Sequelize)
- Utilisateur MySQL en lecture seule (principe du moindre privilège)
- Informations sensibles dans des fichiers `.env` exclus du dépôt
- Messages d'erreur sans détails techniques

## Liens

- Maquettes Figma : [Voir les maquettes](https://www.figma.com/design/KE14Vv9gJBttoeiqx4surj/Trouve-ton-artisan?node-id=47-897&t=gPGGpB6nvGgxGIqj-1)
- Site en ligne : Site en ligne : [https://tta-artisan.alwaysdata.net](https://tta-artisan.alwaysdata.net)
