-- HUMANOVA — Musée des réussites de l'Humanité
-- Nuit de l'Info 2026 — Base de données (Wiam)
-- Structure uniquement. Attention : supprime et recrée la base "humanova".
-- Ordre d'import : 1) humanova.sql  2) donnees.sql

DROP DATABASE IF EXISTS humanova;
CREATE DATABASE humanova CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE humanova;
SET NAMES utf8mb4;

-- =====================================================
-- 1. TABLES
-- =====================================================

CREATE TABLE domaine (
    id_domaine  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom_domaine VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    couleur     CHAR(7) NOT NULL DEFAULT '#3366CC'
) ENGINE=InnoDB;

CREATE TABLE salle (
    id_salle    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom_salle   VARCHAR(150) NOT NULL,
    description TEXT,
    id_domaine  INT UNSIGNED NOT NULL,
    FOREIGN KEY (id_domaine) REFERENCES domaine(id_domaine)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE innovation (
    id_innovation    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titre            VARCHAR(200) NOT NULL,
    description      TEXT,
    annee            SMALLINT UNSIGNED NOT NULL,
    type_innovation  ENUM('reelle','fictive') NOT NULL DEFAULT 'reelle',
    importance       TINYINT UNSIGNED NOT NULL DEFAULT 3,
    image_principale VARCHAR(255),
    id_salle         INT UNSIGNED NOT NULL,
    FOREIGN KEY (id_salle) REFERENCES salle(id_salle)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE source (
    id_source        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titre_source     VARCHAR(255) NOT NULL,
    url_source       VARCHAR(500),
    auteur           VARCHAR(150),
    date_publication DATE
) ENGINE=InnoDB;

CREATE TABLE innovation_source (
    id_innovation INT UNSIGNED NOT NULL,
    id_source     INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_innovation, id_source),
    FOREIGN KEY (id_innovation) REFERENCES innovation(id_innovation)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (id_source) REFERENCES source(id_source)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE media (
    id_media         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    url_media        VARCHAR(500) NOT NULL,
    type_media       ENUM('image','video','audio') NOT NULL DEFAULT 'image',
    texte_alternatif VARCHAR(255),
    id_innovation    INT UNSIGNED NOT NULL,
    FOREIGN KEY (id_innovation) REFERENCES innovation(id_innovation)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE question (
    id_question INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enonce      TEXT NOT NULL,
    explication TEXT,
    difficulte  TINYINT UNSIGNED NOT NULL DEFAULT 1,
    id_domaine  INT UNSIGNED NOT NULL,
    FOREIGN KEY (id_domaine) REFERENCES domaine(id_domaine)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE reponse (
    id_reponse    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    texte_reponse VARCHAR(255) NOT NULL,
    est_correcte  TINYINT(1) NOT NULL DEFAULT 0,
    id_question   INT UNSIGNED NOT NULL,
    FOREIGN KEY (id_question) REFERENCES question(id_question)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;