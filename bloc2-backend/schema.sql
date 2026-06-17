-- BDD wakdo (MySQL 8)
CREATE DATABASE IF NOT EXISTS wakdo_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wakdo_db;

CREATE TABLE IF NOT EXISTS utilisateur (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    login         VARCHAR(60) NOT NULL UNIQUE,
    mot_de_passe  VARCHAR(255) NOT NULL,
    role          ENUM('admin','cuisine','accueil') NOT NULL,
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS produit (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    nom        VARCHAR(120) NOT NULL,
    categorie  VARCHAR(40) NOT NULL,
    prix       DECIMAL(5,2) NOT NULL,
    image      VARCHAR(255),
    actif      TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS commande (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    numero_client  INT NOT NULL,
    mode           ENUM('sur_place','emporter') NOT NULL,
    total          DECIMAL(6,2) NOT NULL,
    etat           ENUM('nouvelle','en_cours','prete','remise') DEFAULT 'nouvelle',
    created_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
    finished_at    DATETIME
);

CREATE TABLE IF NOT EXISTS commande_ligne (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    commande_id  INT NOT NULL,
    article      VARCHAR(255) NOT NULL,
    prix         DECIMAL(5,2) NOT NULL,
    quantite     INT DEFAULT 1,
    FOREIGN KEY (commande_id) REFERENCES commande(id) ON DELETE CASCADE
);

-- comptes demo (mdp = wakdo123)
INSERT INTO utilisateur (login, mot_de_passe, role) VALUES
    ('admin',    '$2b$10$4yrKfGYYwURzHXmbc/o48.qdiFbNlgNZY0CrLdAGyy3H.0PYr1b3O', 'admin'),
    ('cuisine',  '$2b$10$4yrKfGYYwURzHXmbc/o48.qdiFbNlgNZY0CrLdAGyy3H.0PYr1b3O', 'cuisine'),
    ('accueil',  '$2b$10$4yrKfGYYwURzHXmbc/o48.qdiFbNlgNZY0CrLdAGyy3H.0PYr1b3O', 'accueil');

INSERT INTO produit (nom, categorie, prix, image) VALUES
    ('Le 280',          'burger',          6.80, 'assets/burgers/280.png'),
    ('Big Tasty',       'burger',          8.60, 'assets/burgers/BIG_TASTY_1_VIANDE.png'),
    ('Moyenne Frite',   'accompagnement',  2.75, 'assets/frites/MOYENNE_FRITE.png'),
    ('Coca Cola',       'boisson',         1.90, 'assets/boissons/coca-cola.png'),
    ('Classic Barbecue','sauce',           0.70, 'assets/sauces/classic-barbecue.png');
