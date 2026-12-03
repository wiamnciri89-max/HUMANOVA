-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3306
-- Généré le : jeu. 03 déc. 2026 à 23:22
-- Version du serveur : 8.4.7
-- Version de PHP : 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `humanova`
--

-- --------------------------------------------------------

--
-- Structure de la table `domaine`
--

DROP TABLE IF EXISTS `domaine`;
CREATE TABLE IF NOT EXISTS `domaine` (
  `id_domaine` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `nom_domaine` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `couleur` char(7) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '#3366CC',
  PRIMARY KEY (`id_domaine`),
  UNIQUE KEY `nom_domaine` (`nom_domaine`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `domaine`
--

INSERT INTO `domaine` (`id_domaine`, `nom_domaine`, `description`, `couleur`) VALUES
(1, 'Santé', 'Médecine, biotechnologies et bien-être', '#E63946'),
(2, 'Énergie', 'Production et stockage d\'énergie propre', '#F4A261'),
(3, 'Numérique', 'Informatique, IA et communication', '#457B9D'),
(4, 'Espace', 'Exploration spatiale et astronomie', '#6A4C93'),
(5, 'Environnement', 'Climat, biodiversité et écologie', '#2A9D8F');

-- --------------------------------------------------------

--
-- Structure de la table `innovation`
--

DROP TABLE IF EXISTS `innovation`;
CREATE TABLE IF NOT EXISTS `innovation` (
  `id_innovation` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `titre` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `annee` smallint UNSIGNED NOT NULL,
  `type_innovation` enum('reelle','fictive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'reelle',
  `importance` tinyint UNSIGNED NOT NULL DEFAULT '3',
  `image_principale` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_salle` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id_innovation`),
  KEY `id_salle` (`id_salle`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `innovation`
--

INSERT INTO `innovation` (`id_innovation`, `titre`, `description`, `annee`, `type_innovation`, `importance`, `image_principale`, `id_salle`) VALUES
(1, 'Premier smartphone tactile grand public', 'Lancement d\'un téléphone entièrement tactile qui change nos usages.', 2007, 'reelle', 5, 'smartphone.jpg', 3),
(2, 'Vaccins à ARN messager', 'Technologie vaccinale déployée à grande échelle contre le COVID-19.', 2020, 'reelle', 5, 'arnm.jpg', 1),
(3, 'Édition génomique CRISPR-Cas9', 'Outil de modification précise de l\'ADN récompensé par un prix Nobel.', 2012, 'reelle', 5, 'crispr.jpg', 1),
(4, 'Première image d\'un trou noir', 'L\'Event Horizon Telescope dévoile M87*.', 2019, 'reelle', 4, 'trounoir.jpg', 4),
(5, 'Assistants IA génératifs', 'Les modèles de langage entrent dans la vie quotidienne.', 2022, 'reelle', 5, 'ia.jpg', 3),
(6, 'Fusée réutilisable', 'Premiers atterrissages et réutilisations de lanceurs orbitaux.', 2015, 'reelle', 4, 'fusee.jpg', 4),
(7, 'Batteries solides grand public', 'Stockage d\'énergie dense, sûr et rapide à recharger.', 2032, 'fictive', 4, 'batterie.jpg', 2),
(8, 'Fusion nucléaire commerciale', 'Première centrale à fusion injectant de l\'électricité sur le réseau.', 2040, 'fictive', 5, 'fusion.jpg', 2),
(9, 'Organes imprimés en 3D', 'Greffes d\'organes bio-imprimés à partir des cellules du patient.', 2038, 'fictive', 5, 'organes.jpg', 1),
(10, 'Station lunaire habitée', 'Base permanente sur la Lune pour la recherche scientifique.', 2044, 'fictive', 4, 'lune.jpg', 4),
(11, 'Captage massif du CO2', 'Usines de capture atmosphérique à l\'échelle industrielle.', 2035, 'fictive', 4, 'co2.jpg', 5),
(12, 'Restauration des récifs coralliens', 'Programmes de régénération des coraux par bio-ingénierie.', 2030, 'fictive', 3, 'coraux.jpg', 5);

-- --------------------------------------------------------

--
-- Structure de la table `innovation_source`
--

DROP TABLE IF EXISTS `innovation_source`;
CREATE TABLE IF NOT EXISTS `innovation_source` (
  `id_innovation` int UNSIGNED NOT NULL,
  `id_source` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id_innovation`,`id_source`),
  KEY `id_source` (`id_source`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `innovation_source`
--

INSERT INTO `innovation_source` (`id_innovation`, `id_source`) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(7, 5),
(8, 5);

-- --------------------------------------------------------

--
-- Structure de la table `media`
--

DROP TABLE IF EXISTS `media`;
CREATE TABLE IF NOT EXISTS `media` (
  `id_media` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `url_media` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_media` enum('image','video','audio') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'image',
  `texte_alternatif` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_innovation` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id_media`),
  KEY `id_innovation` (`id_innovation`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `media`
--

INSERT INTO `media` (`id_media`, `url_media`, `type_media`, `texte_alternatif`, `id_innovation`) VALUES
(1, 'smartphone.jpg', 'image', 'Un smartphone tactile', 1),
(2, 'arnm.jpg', 'image', 'Flacon de vaccin', 2),
(3, 'trounoir.jpg', 'image', 'Image du trou noir M87*', 4),
(4, 'fusion.mp4', 'video', 'Animation d\'un réacteur à fusion', 8);

-- --------------------------------------------------------

--
-- Structure de la table `question`
--

DROP TABLE IF EXISTS `question`;
CREATE TABLE IF NOT EXISTS `question` (
  `id_question` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `enonce` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `explication` text COLLATE utf8mb4_unicode_ci,
  `difficulte` tinyint UNSIGNED NOT NULL DEFAULT '1',
  `id_domaine` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id_question`),
  KEY `id_domaine` (`id_domaine`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `question`
--

INSERT INTO `question` (`id_question`, `enonce`, `explication`, `difficulte`, `id_domaine`) VALUES
(1, 'Quelle technologie a été au cœur des vaccins anti-COVID de Pfizer et Moderna ?', 'Ces vaccins utilisent de l\'ARN messager pour faire produire une protéine du virus.', 1, 1),
(2, 'Que permet l\'outil CRISPR-Cas9 ?', 'C\'est un « ciseau moléculaire » qui modifie précisément l\'ADN.', 2, 1),
(3, 'Quel objet l\'Event Horizon Telescope a-t-il photographié en 2019 ?', 'Il s\'agit du trou noir supermassif M87*.', 2, 4),
(4, 'Quelle énergie alimente le Soleil ?', 'La fusion nucléaire de l\'hydrogène en hélium.', 1, 2);

-- --------------------------------------------------------

--
-- Structure de la table `reponse`
--

DROP TABLE IF EXISTS `reponse`;
CREATE TABLE IF NOT EXISTS `reponse` (
  `id_reponse` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `texte_reponse` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `est_correcte` tinyint(1) NOT NULL DEFAULT '0',
  `id_question` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id_reponse`),
  KEY `id_question` (`id_question`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `reponse`
--

INSERT INTO `reponse` (`id_reponse`, `texte_reponse`, `est_correcte`, `id_question`) VALUES
(1, 'L\'ARN messager', 1, 1),
(2, 'Le virus inactivé', 0, 1),
(3, 'Les anticorps de synthèse', 0, 1),
(4, 'Modifier l\'ADN', 1, 2),
(5, 'Produire de l\'électricité', 0, 2),
(6, 'Traduire des langues', 0, 2),
(7, 'Un trou noir', 1, 3),
(8, 'Une étoile à neutrons', 0, 3),
(9, 'Une exoplanète', 0, 3),
(10, 'La fusion nucléaire', 1, 4),
(11, 'La fission nucléaire', 0, 4),
(12, 'La combustion du charbon', 0, 4);

-- --------------------------------------------------------

--
-- Structure de la table `salle`
--

DROP TABLE IF EXISTS `salle`;
CREATE TABLE IF NOT EXISTS `salle` (
  `id_salle` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `nom_salle` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `id_domaine` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id_salle`),
  KEY `id_domaine` (`id_domaine`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `salle`
--

INSERT INTO `salle` (`id_salle`, `nom_salle`, `description`, `id_domaine`) VALUES
(1, 'Salle des Soins', 'Les avancées médicales majeures', 1),
(2, 'Salle des Énergies', 'Vers un monde décarboné', 2),
(3, 'Salle de l\'Intelligence', 'L\'essor de l\'IA et du web', 3),
(4, 'Salle des Étoiles', 'Conquête de l\'espace', 4),
(5, 'Salle de la Planète', 'Protéger et restaurer la Terre', 5);

-- --------------------------------------------------------

--
-- Structure de la table `source`
--

DROP TABLE IF EXISTS `source`;
CREATE TABLE IF NOT EXISTS `source` (
  `id_source` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `titre_source` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `url_source` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `auteur` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_publication` date DEFAULT NULL,
  PRIMARY KEY (`id_source`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `source`
--

INSERT INTO `source` (`id_source`, `titre_source`, `url_source`, `auteur`, `date_publication`) VALUES
(1, 'Histoire du smartphone', 'https://example.org/smartphone', 'Rédaction Tech', '2017-06-29'),
(2, 'Les vaccins à ARNm expliqués', 'https://example.org/arnm', 'Institut Pasteur', '2021-03-15'),
(3, 'Prix Nobel de chimie 2020', 'https://example.org/nobel2020', 'Comité Nobel', '2020-10-07'),
(4, 'Event Horizon Telescope', 'https://example.org/eht', 'EHT Collaboration', '2019-04-10'),
(5, 'Prospective énergie 2050', 'https://example.org/energie2050', 'Agence de l\'énergie', '2024-01-20');

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `innovation`
--
ALTER TABLE `innovation`
  ADD CONSTRAINT `innovation_ibfk_1` FOREIGN KEY (`id_salle`) REFERENCES `salle` (`id_salle`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `innovation_source`
--
ALTER TABLE `innovation_source`
  ADD CONSTRAINT `innovation_source_ibfk_1` FOREIGN KEY (`id_innovation`) REFERENCES `innovation` (`id_innovation`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `innovation_source_ibfk_2` FOREIGN KEY (`id_source`) REFERENCES `source` (`id_source`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `media`
--
ALTER TABLE `media`
  ADD CONSTRAINT `media_ibfk_1` FOREIGN KEY (`id_innovation`) REFERENCES `innovation` (`id_innovation`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `question`
--
ALTER TABLE `question`
  ADD CONSTRAINT `question_ibfk_1` FOREIGN KEY (`id_domaine`) REFERENCES `domaine` (`id_domaine`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `reponse`
--
ALTER TABLE `reponse`
  ADD CONSTRAINT `reponse_ibfk_1` FOREIGN KEY (`id_question`) REFERENCES `question` (`id_question`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `salle`
--
ALTER TABLE `salle`
  ADD CONSTRAINT `salle_ibfk_1` FOREIGN KEY (`id_domaine`) REFERENCES `domaine` (`id_domaine`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
