-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : ven. 04 déc. 2026 à 04:08
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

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
-- Structure de la table `daniel_innovation`
--

CREATE TABLE `daniel_innovation` (
  `id` int(11) NOT NULL,
  `titre` varchar(255) DEFAULT NULL,
  `annee` int(11) DEFAULT NULL,
  `categorie` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `besoin` text DEFAULT NULL,
  `type` varchar(20) DEFAULT NULL,
  `id_salle` int(11) DEFAULT NULL,
  `importance` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `daniel_innovation`
--

INSERT INTO `daniel_innovation` (`id`, `titre`, `annee`, `categorie`, `description`, `besoin`, `type`, `id_salle`, `importance`) VALUES
(1, 'Amazon Web Services (AWS), serveurs et stockage loués dans le cloud', 2006, 'Informatique', 'Amazon lance au printemps 2006 ses services d\'informatique en nuage : stockage en ligne S3, puis quelques mois plus tard serveurs virtuels EC2 (bêta mise en service le 25 août 2006), loués à la demande et arrêtés quand la tâche est finie.', 'Disposer de serveurs et de stockage à la demande, sans acheter ni gérer ses propres machines (une infrastructure jugée chère et complexe).', 'reelle', 5, 4),
(2, 'iPhone, smartphone à écran tactile', 2007, 'Électronique grand public', 'Apple présente le 9 janvier 2007 un appareil qui réunit téléphone mobile, baladeur et navigateur Internet, piloté au doigt grâce à un écran tactile multipoint. Mise en vente aux États-Unis en juin 2007.', 'Réunir téléphone, baladeur et accès à Internet dans un seul appareil de poche, piloté au doigt.', 'reelle', 5, 5),
(3, 'Bitcoin, monnaie numérique de pair à pair', 2009, 'Finance', 'Le 3 janvier 2009, Satoshi Nakamoto (pseudonyme) crée le premier bloc du réseau Bitcoin, décrit dans un livre blanc du 31 octobre 2008. Les échanges sont enregistrés dans un registre partagé (blockchain), sans banque ni tiers de confiance.', 'Payer directement entre deux personnes sur Internet, sans passer par une banque ou un autre intermédiaire.', 'reelle', 6, 4),
(4, 'Hywind, première éolienne en mer flottante à grande échelle', 2009, 'Énergie', 'Le 8 septembre 2009, la Norvège inaugure Hywind, à 10 km au large de l\'île de Karmøy : une éolienne de 100 m de haut posée sur un flotteur retenu par 3 câbles, et non fixée au fond. Elle peut être installée par 120 à 700 m de fond.', 'Produire de l\'électricité éolienne en eaux profondes, là où les éoliennes fixées au fond (jusqu\'à environ 30 m de profondeur) ne peuvent pas aller.', 'reelle', 4, 3),
(5, 'CRISPR-Cas9, ciseaux génétiques', 2012, 'Biotechnologies', 'Emmanuelle Charpentier et Jennifer Doudna publient en 2012 dans la revue Science une méthode pour couper l\'ADN à un endroit choisi (« ciseaux génétiques »). Prix Nobel de chimie 2020.', 'Couper et modifier l\'ADN à un endroit choisi, pour étudier ou corriger un gène.', 'reelle', 2, 4),
(6, 'Mains imprimées en 3D en libre accès (réseau e-NABLE)', 2013, 'Santé', 'Après la Robohand (décembre 2012), les plans d\'une main mécanique imprimable en 3D sont publiés en libre accès en janvier 2013 ; en juillet 2013 naît e-NABLE, réseau de bénévoles qui impriment et offrent ces mains (près de 5 000 bénévoles en 2015).', 'Équiper gratuitement les enfants et adultes nés sans doigts ou amputés : 50 à 300 € de matériaux, contre jusqu\'à plusieurs milliers d\'euros pour une prothèse classique.', 'reelle', 6, 3),
(7, 'Atterrissage du premier étage réutilisable Falcon 9', 2015, 'Espace', 'Le 21 décembre 2015 (heure de Floride), le premier étage d\'une fusée Falcon 9 de SpaceX revient se poser à la verticale à Cap Canaveral après avoir placé 11 satellites en orbite. Première pour un lanceur orbital : la fusée devient réutilisable.', 'Récupérer et réutiliser le premier étage de la fusée au lieu de le perdre à chaque lancement, pour baisser le coût d\'accès à l\'espace.', 'reelle', 3, 4),
(8, 'Premiers réseaux 5G commerciaux à l\'échelle d\'un pays', 2019, 'Télécommunications', 'Le 3 avril 2019 à 23 h, les 3 opérateurs sud-coréens (KT, SK Telecom, LG Uplus) ouvrent les premiers réseaux mobiles 5G commerciaux d\'un pays entier, le même jour que Verizon aux États-Unis (2 villes).', 'Faire passer plus de données, plus vite et avec moins de délai (latence) sur les réseaux mobiles.', 'reelle', 5, 4),
(9, 'Vaccin à ARN messager contre la Covid-19 (Comirnaty)', 2020, 'Santé', 'Le 21 décembre 2020, la Commission européenne autorise le vaccin de BioNTech et Pfizer, premier vaccin contre la Covid-19 autorisé dans l\'UE, conçu avec la technologie de l\'ARN messager. Efficacité de 95 % dans l\'essai clinique (environ 44 000 participants).', 'Protéger la population contre la Covid-19 en pleine pandémie.', 'reelle', 2, 5),
(10, 'Enzyme qui recycle le plastique PET en nouvelles bouteilles', 2020, 'Écologie', 'Le 8 avril 2020, le Toulouse Biotechnology Institute (laboratoire public INSA, INRAE, CNRS) et la société Carbios publient dans Nature une enzyme modifiée qui décompose 90 % du PET en 10 heures ; les briques obtenues refont du PET neuf, moulé en bouteilles.', 'Recycler les bouteilles et emballages en PET en plastique neuf de même qualité, pour réduire les déchets plastiques.', 'reelle', 4, 3),
(11, 'Robot quadrupède Spot mis en vente', 2020, 'Robotique', 'Le 16 juin 2020, Boston Dynamics met en vente aux États-Unis Spot, robot à 4 pattes qui monte les escaliers et passe sur les terrains accidentés, au prix de départ de 74 500 dollars (environ 66 300 euros).', 'Aider ou remplacer l\'humain dans les tâches pénibles ou dangereuses : inspection de sites industriels, chantiers, lieux à risque.', 'reelle', 1, 3),
(12, 'Télescope spatial James Webb', 2021, 'Astronomie', 'Le 25 décembre 2021, une fusée Ariane 5 lance depuis Kourou (Guyane) le télescope James Webb de la NASA, de l\'ESA et de l\'Agence spatiale canadienne, doté d\'un miroir de 6,5 m qui observe en infrarouge.', 'Voir la lumière des toutes premières galaxies et étudier les planètes qui tournent autour d\'autres étoiles.', 'reelle', 3, 4),
(13, 'Ignition de fusion nucléaire au National Ignition Facility', 2022, 'Énergie', 'Le 5 décembre 2022, le National Ignition Facility (laboratoire Lawrence Livermore, États-Unis) obtient pour la première fois plus d\'énergie de fusion (3,15 MJ) que l\'énergie laser envoyée sur la cible (2,05 MJ), soit un gain d\'environ 1,5.', 'Prouver qu\'une réaction de fusion peut produire plus d\'énergie qu\'on ne lui en fournit, première étape vers une électricité propre.', 'reelle', 5, 3),
(14, 'Premier implant cérébral Neuralink chez l\'humain', 2024, 'Neurotechnologies', 'Le 28 janvier 2024, Neuralink pose son implant cérébral (64 fils très fins insérés par un robot) chez un premier patient tétraplégique, qui pilote ensuite un ordinateur par la pensée (échecs en ligne, jeu vidéo).', 'Permettre aux personnes paralysées de contrôler un ordinateur ou un téléphone par la pensée.', 'reelle', 2, 3),
(15, 'IRM Iseult, la plus puissante au monde (11,7 teslas)', 2024, 'Santé', 'Le 2 avril 2024, le CEA dévoile les premières images de cerveau humain de l\'IRM Iseult (centre NeuroSpin) : champ de 11,7 teslas contre 1,5 à 3 teslas à l\'hôpital, résolution de 0,2 mm obtenue en 4 minutes environ.', 'Voir le cerveau vivant avec une précision jusqu\'à 10 fois plus grande, pour mieux comprendre et soigner Alzheimer, Parkinson et d\'autres maladies du cerveau.', 'reelle', 2, 3),
(16, 'Euro numérique en circulation', 2029, 'Finance', 'Projection fictive. La BCE met en circulation l\'euro numérique, monnaie publique émise par les banques centrales et utilisable sur téléphone, en complément des billets. Base réelle : pilote prévu mi-2027 et émission possible en 2029 si le règlement européen est adopté en 2026 ; coût de développement estimé à 1,3 milliard d\'euros.', 'Payer partout dans la zone euro (magasin, Internet, entre particuliers, même hors ligne) avec une monnaie publique numérique, en complément des espèces.', 'fictive', 6, 3),
(17, 'Réseau mobile 6G grand public', 2030, 'Télécommunications', 'Projection fictive. Les premiers réseaux 6G ouvrent au grand public, avec la réactivité nécessaire à la réalité étendue et aux usines automatisées. Base réelle : cadre IMT-2030 de l\'UIT (décembre 2023) ; premières normes 3GPP attendues début 2029.', 'Connecter des milliards d\'objets (usines, véhicules, capteurs) avec un réseau plus rapide et plus réactif que la 5G.', 'fictive', 5, 4),
(18, 'Voiture électrique à batterie solide : 1 000 km et recharge en 10 minutes', 2030, 'Transports', 'Projection fictive. Les batteries « tout solide » équipent des voitures électriques de série : 1 000 km d\'autonomie et 80 % de charge en 10 minutes. Base réelle : Toyota vise une production en 2027-2028 (1 000 km, 80 % en 10 min ou moins) ; Samsung SDI vise une production de masse en 2027 (environ 965 km, recharge en 9 min, coût encore élevé).', 'Rouler 1 000 km et recharger en 10 minutes, pour lever les freins d\'autonomie et d\'attente de la voiture électrique.', 'fictive', 5, 4),
(19, 'Lunettes de réalité augmentée qui remplacent le smartphone', 2031, 'Électronique grand public', 'Projection fictive. Des lunettes légères affichent messages, itinéraires et assistant IA dans le champ de vision ; une partie des utilisateurs abandonne le smartphone. Base réelle : prototype Orion de Meta présenté en septembre 2024 (environ 10 000 dollars l\'unité, non commercialisé).', 'Avoir l\'information et l\'assistant IA devant les yeux, sans sortir son téléphone.', 'fictive', 5, 5),
(20, 'Taxis volants électriques en service régulier', 2032, 'Aéronautique', 'Projection fictive. Des aéronefs électriques à décollage vertical transportent des passagers entre aéroports et centres-villes dans plusieurs métropoles, dont Paris. Base réelle : Joby prévoit ses premiers vols passagers à Dubaï en 2026, sans certification américaine à fin 2025 ; à Paris, Volocopter a renoncé aux vols pendant les JO 2024, faute de moteurs certifiés.', 'Traverser une grande ville ou rejoindre l\'aéroport en quelques minutes, au-dessus des embouteillages.', 'fictive', 5, 3),
(21, 'Ordinateur quantique tolérant aux erreurs', 2033, 'Informatique', 'Projection fictive. Un ordinateur quantique corrige ses propres erreurs et exécute des calculs utiles hors de portée des supercalculateurs (chimie, matériaux). Base réelle : feuille de route IBM, Starling en 2029 (200 qubits logiques) puis Blue Jay en 2033 (2 000 qubits logiques).', 'Faire des calculs impossibles pour les supercalculateurs, par exemple simuler des molécules pour créer médicaments et matériaux.', 'fictive', 5, 4),
(22, 'Robot humanoïde d\'aide à domicile', 2034, 'Robotique', 'Projection fictive. Un robot humanoïde autonome aide les personnes âgées chez elles : ménage, repas, rappels de médicaments, alerte en cas de chute. Base réelle : robot NEO de 1X, en précommande depuis octobre 2025 à 20 000 dollars (ou 430 euros par mois) et encore partiellement téléopéré.', 'Aider les personnes âgées à rester chez elles plus longtemps, en sécurité.', 'fictive', 1, 4),
(23, 'Thérapies CRISPR courantes contre les maladies génétiques', 2035, 'Biotechnologies', 'Projection fictive. Les thérapies par édition du génome CRISPR deviennent des traitements courants pour plusieurs maladies génétiques. Base réelle : Casgevy, premier médicament CRISPR, autorisé aux États-Unis le 8 décembre 2023 puis dans l\'UE le 9 février 2024 ; 28 patients drépanocytaires sur 29 sans crise douloureuse pendant au moins 12 mois.', 'Guérir une maladie génétique (drépanocytose, bêta-thalassémie) en un seul traitement au lieu de soins à vie.', 'fictive', 2, 4),
(24, 'Viande cultivée au prix de la viande d\'élevage', 2036, 'Agriculture / Alimentation', 'Projection fictive. La viande issue de cellules cultivées en bioréacteur atteint le même prix que la viande d\'élevage et entre dans les cantines. Base réelle : ventes autorisées à Singapour (décembre 2020) puis aux États-Unis (juin 2023).', 'Nourrir la population avec de la vraie viande, sans abattage et avec moins de terres et d\'émissions qu\'avec l\'élevage.', 'fictive', 4, 4),
(25, 'Implant cérébral qui rend la parole', 2037, 'Neurotechnologies', 'Projection fictive. Un implant cérébral sans fil, posé en routine, transforme en voix les mots que la personne paralysée essaie de prononcer. Base réelle : UCSF (2023, Nature), près de 80 mots par minute avec un avatar parlant ; UC Davis (2024, New England Journal of Medicine), jusqu\'à 97 % de précision chez un patient atteint de SLA.', 'Redonner la parole aux personnes paralysées ou atteintes de SLA (maladie de Charcot).', 'fictive', 2, 3),
(26, 'Premier organe imprimé en 3D greffé', 2038, 'Santé', 'Projection fictive. Un rein bio-imprimé à partir des cellules du patient est greffé pour la première fois, sans traitement anti-rejet. Base réelle : programme PRINT de l\'agence américaine ARPA-H (lancé en mars 2024) pour imprimer reins, foies et cœurs ; selon l\'Inserm (2022), la bio-impression reste à ses débuts.', 'Réduire l\'attente de greffe : aux États-Unis, 120 000 personnes attendent un organe pour 45 000 greffes par an.', 'fictive', 2, 3),
(27, 'Première centrale à fusion reliée au réseau électrique', 2040, 'Énergie', 'Projection fictive. Une centrale à fusion fournit pour la première fois de l\'électricité en continu au réseau. Base réelle : centrale ARC de Commonwealth Fusion Systems (400 MW, Virginie) annoncée pour le début des années 2030, Google ayant réservé 200 MW ; ITER prévoit ses premières réactions deutérium-tritium à partir de 2039.', 'Produire une électricité abondante sans CO2 (une centrale ARC alimenterait environ 150 000 foyers).', 'fictive', 5, 5),
(28, 'Première biosignature détectée sur une exoplanète', 2042, 'Astronomie', 'Projection fictive. Le télescope géant ELT (39 m, Chili) et son spectrographe ANDES repèrent dans l\'atmosphère d\'une planète proche un mélange de gaz difficile à expliquer sans vie. Base réelle : première lumière de l\'ELT prévue en mars 2029 ; ANDES (120 M€) conçu pour chercher des biosignatures.', 'Savoir si la vie existe ailleurs que sur Terre.', 'fictive', 3, 4),
(29, 'Premiers humains sur Mars', 2044, 'Espace', 'Projection fictive. Quatre astronautes se posent sur Mars après plusieurs mois de voyage et y séjournent quelques semaines. Base réelle : architecture « Moon to Mars » de la NASA ; Starship de SpaceX, premier vol non habité vers Mars annoncé pour fin 2026.', 'Explorer Mars sur place, y chercher des traces de vie passée et tester la vie humaine hors de la Terre.', 'fictive', 3, 5),
(30, 'Intelligence artificielle générale', 2046, 'Intelligence artificielle', 'Projection fictive. Une IA apprend n\'importe quelle tâche intellectuelle et égale l\'humain sur la plupart d\'entre elles, sous le contrôle d\'autorités de sûreté internationales. Base réelle : Google DeepMind juge une IA générale « plausible » d\'ici 2030 (avril 2025) ; OpenAI en a fait sa mission ; des experts jugent la notion trop floue pour être mesurée.', 'Accélérer la recherche sur les grands défis (diagnostic médical, médicaments, climat) avec une IA aussi capable que l\'humain sur la plupart des tâches intellectuelles.', 'fictive', 1, 5);

-- --------------------------------------------------------

--
-- Structure de la table `daniel_source`
--

CREATE TABLE `daniel_source` (
  `id_innovation` int(11) NOT NULL,
  `source1_titre` varchar(255) DEFAULT NULL,
  `source1_url` varchar(500) DEFAULT NULL,
  `source1_date` varchar(100) DEFAULT NULL,
  `source1_organisme` varchar(150) DEFAULT NULL,
  `source2_titre` varchar(255) DEFAULT NULL,
  `source2_url` varchar(500) DEFAULT NULL,
  `source2_date` varchar(100) DEFAULT NULL,
  `source2_organisme` varchar(150) DEFAULT NULL,
  `source1_date_sql` date DEFAULT NULL,
  `source2_date_sql` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `daniel_source`
--

INSERT INTO `daniel_source` (`id_innovation`, `source1_titre`, `source1_url`, `source1_date`, `source1_organisme`, `source2_titre`, `source2_url`, `source2_date`, `source2_organisme`, `source1_date_sql`, `source2_date_sql`) VALUES
(1, 'Our Origins', 'https://aws.amazon.com/about-aws/our-origins/', 'Non datée (lancement au printemps 2006)', 'Amazon Web Services', 'How Amazon EC2 grew from a notion into a foundational element of cloud computing', 'https://techcrunch.com/2021/08/28/how-amazon-ec2-grew-from-a-notion-into-a-foundational-element-of-cloud-computing/', '28/08/2021', 'TechCrunch (Ron Miller)', NULL, '2021-08-28'),
(2, 'Apple réinvente le téléphone avec iPhone', 'https://www.apple.com/fr/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/', '09/01/2007', 'Apple', 'The iPhone is 10 years old. Watch as Steve Jobs unveils the very first', 'https://www.weforum.org/stories/2017/01/the-iphone-is-10-years-old-watch-as-steve-jobs-unveils-the-very-first/', '09/01/2017', 'Forum économique mondial', '2007-01-09', '2017-01-09'),
(3, 'Le bitcoin (ABC de l\'économie)', 'https://www.banque-france.fr/system/files/2024-08/le-bitcoin.pdf', 'Juillet 2023', 'Banque de France', 'Qu\'est-ce que le Bitcoin Genesis Block ? Comment tout a commencé', 'https://decrypt.co/fr/resources/quest-ce-que-le-bitcoin-genesis-block-comment-tout-a-commence', '10/02/2021 (mis à jour le 30/04/2024)', 'Decrypt', NULL, '2021-02-10'),
(4, 'Opening of Hywind – the world\'s first full-scale floating wind turbine', 'https://www.regjeringen.no/no/aktuelt/opening-of-hywind--the-worlds-first-full/id576658/', '10/09/2009', 'Gouvernement norvégien (ministère du Pétrole et de l\'Énergie)', 'La première éolienne offshore flottante au monde', 'https://www.batiweb.com/actualites/developpement-durable/la-premiere-eolienne-offshore-flottante-au-monde-13641', '14/09/2009 (mis à jour le 30/04/2025)', 'Batiweb', '2009-09-10', '2009-09-14'),
(5, 'Jennifer Doudna and Emmanuelle Charpentier\'s Experiment About the CRISPR/cas 9 System\'s Role in Adaptive Bacterial Immunity (2012)', 'https://embryo.asu.edu/pages/jennifer-doudna-and-emmanuelle-charpentiers-experiment-about-crisprcas-9-systems-role-adaptive', '19/10/2017', 'Arizona State University', 'The Nobel Prize in Chemistry 2020', 'https://www.nobelprize.org/prizes/chemistry/2020/summary/', 'Non indiquée (prix du 07/10/2020)', 'Nobel Prize Outreach', '2017-10-19', NULL),
(6, 'About us', 'https://enablingthefuture.org/about/', 'Non datée (historique 2012-2013)', 'e-NABLE (Enabling The Future)', 'Un premier français équipé d\'une main imprimée en 3D', 'https://www.3dnatives.com/francais-main-imprimee-3d-17082015', '17/08/2015', '3Dnatives (Alex M.)', NULL, '2015-08-17'),
(7, '45th SW launches ORBCOMM, lands first stage booster', 'https://www.af.mil/News/Article-Display/Article/637696/45th-sw-launches-orbcomm-lands-first-stage-booster', '22/12/2015', 'US Air Force (45th Space Wing)', 'SpaceX Falcon 9 Returns to Flight, Sticks Landing at Cape Canaveral', 'https://www.planetary.org/articles/20151221-spacex-rtf-sticks-landing', '21/12/2015', 'The Planetary Society', '2015-12-22', '2015-12-21'),
(8, 'Big day for commercial 5G in U.S. and South Korea', 'https://www.ericsson.com/en/news/2019/4/commercial-5g-in-us-and-south-korea', '04/04/2019', 'Ericsson', 'La Corée du Sud devient le premier pays à lancer officiellement la 5G', 'https://siecledigital.fr/2019/04/08/la-coree-du-sud-devient-le-premier-pays-a-lancer-officiellement-la-5g/', '08/04/2019', 'Siècle Digital (Valentin Cimino)', '2019-04-04', '2019-04-08'),
(9, 'EMA recommends first COVID-19 vaccine for authorisation in the EU', 'https://www.ema.europa.eu/en/news/ema-recommends-first-covid-19-vaccine-authorisation-eu', '21/12/2020', 'Agence européenne des médicaments (EMA)', 'Décision d\'exécution de la Commission du 21.12.2020 portant autorisation de mise sur le marché conditionnelle (Comirnaty)', 'https://ec.europa.eu/health/documents/community-register/2020/20201221150522/dec_150522_fr.pdf', '21/12/2020', 'Commission européenne', '2020-12-21', '2020-12-21'),
(10, 'Development of a new enzyme for the recycling of PET plastic waste into new bottles', 'https://www.inrae.fr/en/news/development-new-enzyme-recycling-pet-plastic-waste-new-bottles', '09/04/2020', 'INRAE', 'An engineered PET depolymerase to break down and recycle plastic bottles (Nature, vol. 580)', 'https://www.inrae.fr/sites/default/files/an_engineered_pet-depolymerase_to_break_down_and_recycle_plastic_bottles.pdf', '08/04/2020', 'Tournier et al. (TBI, Carbios)', '2020-04-09', '2020-04-08'),
(11, 'Boston Dynamics Launches Commercial Sales of Spot Robot', 'https://bostondynamics.com/news/boston-dynamics-launches-commercial-sales-of-spot-robot/', '16/06/2020', 'Boston Dynamics', 'Boston Dynamics : le robot Spot désormais disponible à la vente aux États-Unis', 'https://siecledigital.fr/2020/06/17/boston-dynamics-ouvre-son-robot-spot-a-la-vente-aux-etats-unis/', '17/06/2020', 'Siècle Digital (Joana Pimenta)', '2020-06-16', '2020-06-17'),
(12, 'NASA\'s Webb Telescope Launches to See First Galaxies, Distant Worlds', 'https://science.nasa.gov/missions/webb/nasas-webb-telescope-launches-to-see-first-galaxies-distant-worlds', '25/12/2021', 'NASA', 'N° 45–2021: Webb liftoff on Ariane 5 to unlock secrets of the Universe', 'https://esa.int/Newsroom/Press_Releases/Webb_liftoff_on_Ariane_5_to_unlock_secrets_of_the_Universe', '25/12/2021', 'Agence spatiale européenne (ESA)', '2021-12-25', '2021-12-25'),
(13, 'DOE National Laboratory Makes History by Achieving Fusion Ignition', 'https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition', '12/12/2022', 'Département de l\'Énergie des États-Unis (DOE)', 'Une étape sur la voie de la fusion nucléaire par laser (Reflets de la physique n° 83)', 'https://www.refletsdelaphysique.fr/articles/refdp/pdf/2026/01/refdp202683p22.pdf', '2026', 'Société française de physique', '2022-12-12', NULL),
(14, 'PRIME Study Progress Update', 'https://neuralink.com/blog/prime-study-progress-update', '12/04/2024', 'Neuralink', 'Elon Musk affirme que Neuralink a posé un premier implant cérébral sur un humain', 'https://fr.euronews.com/next/2024/01/30/elon-musk-affirme-que-neuralink-a-pose-un-premier-implant-cerebral-sur-un-humain', '30/01/2024', 'Euronews (Pascale Davies)', '2024-04-12', '2024-01-30'),
(15, 'A world premiere: the living brain imaged with unrivaled clarity thanks to the world\'s most powerful MRI machine', 'https://www.cea.fr/english/Pages/News/world-premiere-living-brain-imaged-with-unrivaled-clarity-thanks-to-world-most-powerful-MRI-machine.aspx', '02/04/2024', 'CEA', 'Le cerveau dévoilé par l\'IRM le plus puissant de la planète', 'https://www.info.gouv.fr/actualite/le-cerveau-devoile-par-lirm-le-plus-puissant-de-la-planete', '04/04/2024', 'Gouvernement français (info.gouv.fr)', '2024-04-02', '2024-04-04'),
(16, 'L\'Eurosystème ouvre la prochaine étape du projet d\'euro numérique', 'https://ecb.europa.eu/press/pr/date/2025/html/ecb.pr251030~8c5b5beef0.fr.html', '30/10/2025', 'Banque centrale européenne (BCE)', 'L\'euro numérique', 'https://www.banque-france.fr/fr/strategie-monetaire/moyens-de-paiement/leuro-numerique', 'Non datée (après le 29/10/2025)', 'Banque de France', '2025-10-30', NULL),
(17, 'ITU advances the development of IMT-2030 for 6G mobile technologies', 'https://www.itu.int/en/mediacentre/Pages/PR-2023-12-01-IMT-2030-for-6G-mobile-technologies.aspx', '01/12/2023', 'Union internationale des télécommunications (UIT)', '6G standardization timeline, key milestones, and RAN decisions', 'https://www.ericsson.com/en/blog/2026/6/6g-standardization-key-milestones-and-ran-decisions', 'Juin 2026', 'Ericsson', '2023-12-01', NULL),
(18, 'Toyota Teases Solid-State Batteries in 2027', 'https://spectrum.ieee.org/toyota-solid-state-battery-2665713111', '26/09/2023', 'IEEE Spectrum (Lawrence Ulrich)', 'Des batteries très longue durée chez Samsung, bientôt dans votre voiture « super premium »', 'https://www.journaldugeek.com/2024/08/12/des-batteries-tres-longue-duree-chez-samsung-bientot-dans-votre-voiture-super-premium/', '12/08/2024', 'Journal du Geek', '2023-09-26', '2024-08-12'),
(19, 'Introducing Orion, Our First True Augmented Reality Glasses', 'https://about.fb.com/news/2024/09/introducing-orion/', '25/09/2024', 'Meta', 'Meta offers a glimpse through its supposed iPhone killer: Orion', 'https://techcrunch.com/2024/09/28/meta-offers-a-glimpse-through-its-supposed-iphone-killer-orion', '28/09/2024', 'TechCrunch (Maxwell Zeff)', '2024-09-25', '2024-09-28'),
(20, 'First Air Taxi Service to Launch in Dubai in 2026', 'https://spectrum.ieee.org/joby-air-taxi', '28/12/2025', 'IEEE Spectrum (Elan Head)', 'JO-2024 : pas de « taxis volants » à Paris pendant les Jeux, faute de certification', 'https://www.linfodurable.fr/environnement/jo-2024-pas-de-taxis-volants-paris-pendant-les-jeux-faute-de-certification-46477', '08/08/2024', 'L\'info durable (AFP)', '2025-12-28', '2024-08-08'),
(21, 'IBM lays out clear path to fault-tolerant quantum computing', 'https://www.ibm.com/quantum/blog/large-scale-ftqc', '10/06/2025', 'IBM', 'Le plan d\'IBM pour des ordinateurs quantiques « à grande échelle et tolérants aux erreurs »', 'https://next.ink/187929/le-plan-dibm-pour-des-ordinateurs-quantiques-a-grande-echelle-et-tolerants-aux-erreurs/', '16/06/2025', 'Next', '2025-06-10', '2025-06-16'),
(22, '1X NEO Home Robot Order Today', 'https://1x.tech/discover/neo-home-robot', '28/10/2025', '1X Technologies', 'Voici Neo, le premier robot humanoïde domestique qui peut (presque) tout faire chez vous pour 430 euros par mois', 'https://www.futura-sciences.com/tech/actualites/robotique-voici-neo-premier-robot-humanoide-domestique-peut-presque-tout-faire-chez-vous-430-euros-mois-126977', '30/10/2025', 'Futura-Sciences', '2025-10-28', '2025-10-30'),
(23, 'FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease', 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease', '08/12/2023', 'Food and Drug Administration (FDA, États-Unis)', 'Casgevy (exagamglogene autotemcel) – EPAR', 'https://www.ema.europa.eu/en/medicines/human/EPAR/casgevy', 'Autorisation conditionnelle du 09/02/2024', 'Agence européenne des médicaments (EMA)', '2023-12-08', NULL),
(24, 'World\'s first regulatory approval for cultivated meat begins \'new space race for the future of food\'', 'https://gfieurope.org/blog/worlds-first-regulatory-approval-for-cultivated-meat-begins-new-space-race-for-the-future-of-food/', '02/12/2020', 'Good Food Institute Europe', 'Federal regulation (cultivated meat)', 'https://cultivatedmeat.ucdavis.edu/federal-regulation', 'Non indiquée', 'Université de Californie à Davis', '2020-12-02', NULL),
(25, 'New brain-computer interface allows man with ALS to \'speak\' again', 'https://health.ucdavis.edu/welcome/news/headlines/new-brain-computer-interface-allows-man-with-als-to-speak-again/2024/08', '14/08/2024', 'UC Davis Health', 'How Artificial Intelligence Gave a Paralyzed Woman Her Voice Back', 'https://www.ucsf.edu/news/2023/08/425986/how-artificial-intelligence-gave-paralyzed-woman-her-voice-back', '23/08/2023', 'Université de Californie à San Francisco (UCSF)', '2024-08-14', '2023-08-23'),
(26, 'ARPA-H launches program to bioprint organs on demand', 'https://arpa-h.gov/news-and-events/arpa-h-launches-program-bioprint-organs-demand', '27/03/2024', 'ARPA-H (ministère de la Santé des États-Unis)', 'Down to the Bare Bones of Regenerative Medicine', 'https://www.inserm.fr/en/news/down-to-the-bare-bones-of-regenerative-medicine/', '16/09/2022', 'Inserm', '2024-03-27', '2022-09-16'),
(27, 'MIT spinout Commonwealth Fusion Systems unveils plans for the world\'s first fusion power plant', 'https://news.mit.edu/2024/commonwealth-fusion-systems-unveils-worlds-first-fusion-power-plant-1217', '17/12/2024', 'MIT News (Zach Winn)', 'Google signs up for power from future fusion plant', 'https://world-nuclear-news.org/articles/google-backs-fusion-power', '01/07/2025', 'World Nuclear News', '2024-12-17', '2025-07-01'),
(28, 'Telescope first light for ESO\'s Extremely Large Telescope now planned for March 2029', 'https://eso.org/public/announcements/ann25001/', '14/03/2025', 'ESO', 'ANDES, le spectrographe qui traquera la vie dans l\'Univers', 'https://www.unige.ch/medias/2024-2/spectrographe-andes', '05/06/2024', 'Université de Genève', '2025-03-14', '2024-06-05'),
(29, 'Why Moon and Mars? How NASA\'s Moon to Mars Architecture Paves the Way to Mars', 'https://ntrs.nasa.gov/citations/20250009282', '29/09/2025', 'NASA', 'Elon Musk promet un voyage vers Mars en 2026… mais son Starship est-il vraiment prêt ?', 'https://www.futura-sciences.com/sciences/actualites/astronautique-elon-musk-promet-voyage-vers-mars-2026-mais-son-starship-il-vraiment-pret-129787/', '05/01/2026', 'Futura-Sciences', '2025-09-29', '2026-01-05'),
(30, 'Taking a responsible path to AGI', 'https://deepmind.google/discover/blog/taking-a-responsible-path-to-agi/', '02/04/2025', 'Google DeepMind', 'Google DeepMind 145-page paper predicts AGI will match human skills by 2030 — and warns of existential threats', 'https://fortune.com/2025/04/04/google-deeepmind-agi-ai-2030-risk-destroy-humanity/', '04/04/2025', 'Fortune (Beatrice Nolan)', '2025-04-02', '2025-04-04');

-- --------------------------------------------------------

--
-- Structure de la table `domaine`
--

CREATE TABLE `domaine` (
  `id_domaine` int(10) UNSIGNED NOT NULL,
  `nom_domaine` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `couleur` char(7) NOT NULL DEFAULT '#3366CC'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `domaine`
--

INSERT INTO `domaine` (`id_domaine`, `nom_domaine`, `description`, `couleur`) VALUES
(1, 'Santé', 'Médecine, biotechnologies et bien-être', '#E63946'),
(2, 'Énergie', 'Production et stockage d\'énergie propre', '#F4A261'),
(3, 'Numérique', 'Informatique, IA et communication', '#457B9D'),
(4, 'Espace', 'Exploration spatiale et astronomie', '#6A4C93'),
(5, 'Environnement', 'Climat, biodiversité et écologie', '#2A9D8F'),
(6, 'Sciences et technologies', 'Informatique quantique, nouveaux matériaux et énergie de fusion', '#06b6d4'),
(7, 'Société et humanité', 'Communs numériques, accessibilité universelle et innovations solidaires', '#f97316'),
(8, 'Hasard', 'Les grandes découvertes faites par accident', '#ff2a85');

-- --------------------------------------------------------

--
-- Structure de la table `innovation`
--

CREATE TABLE `innovation` (
  `id_innovation` int(10) UNSIGNED NOT NULL,
  `titre` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `annee` smallint(5) UNSIGNED NOT NULL,
  `type_innovation` enum('reelle','fictive') NOT NULL DEFAULT 'reelle',
  `importance` tinyint(3) UNSIGNED NOT NULL DEFAULT 3,
  `image_principale` varchar(255) DEFAULT NULL,
  `id_salle` int(10) UNSIGNED NOT NULL,
  `besoin` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `innovation`
--

INSERT INTO `innovation` (`id_innovation`, `titre`, `description`, `annee`, `type_innovation`, `importance`, `image_principale`, `id_salle`, `besoin`) VALUES
(1, 'Amazon Web Services (AWS), serveurs et stockage loués dans le cloud', 'Amazon lance au printemps 2006 ses services d\'informatique en nuage : stockage en ligne S3, puis quelques mois plus tard serveurs virtuels EC2 (bêta mise en service le 25 août 2006), loués à la demande et arrêtés quand la tâche est finie.', 2006, 'reelle', 4, NULL, 5, 'Disposer de serveurs et de stockage à la demande, sans acheter ni gérer ses propres machines (une infrastructure jugée chère et complexe).'),
(2, 'iPhone, smartphone à écran tactile', 'Apple présente le 9 janvier 2007 un appareil qui réunit téléphone mobile, baladeur et navigateur Internet, piloté au doigt grâce à un écran tactile multipoint. Mise en vente aux États-Unis en juin 2007.', 2007, 'reelle', 5, NULL, 5, 'Réunir téléphone, baladeur et accès à Internet dans un seul appareil de poche, piloté au doigt.'),
(3, 'Bitcoin, monnaie numérique de pair à pair', 'Le 3 janvier 2009, Satoshi Nakamoto (pseudonyme) crée le premier bloc du réseau Bitcoin, décrit dans un livre blanc du 31 octobre 2008. Les échanges sont enregistrés dans un registre partagé (blockchain), sans banque ni tiers de confiance.', 2009, 'reelle', 4, NULL, 6, 'Payer directement entre deux personnes sur Internet, sans passer par une banque ou un autre intermédiaire.'),
(4, 'Hywind, première éolienne en mer flottante à grande échelle', 'Le 8 septembre 2009, la Norvège inaugure Hywind, à 10 km au large de l\'île de Karmøy : une éolienne de 100 m de haut posée sur un flotteur retenu par 3 câbles, et non fixée au fond. Elle peut être installée par 120 à 700 m de fond.', 2009, 'reelle', 3, NULL, 4, 'Produire de l\'électricité éolienne en eaux profondes, là où les éoliennes fixées au fond (jusqu\'à environ 30 m de profondeur) ne peuvent pas aller.'),
(5, 'CRISPR-Cas9, ciseaux génétiques', 'Emmanuelle Charpentier et Jennifer Doudna publient en 2012 dans la revue Science une méthode pour couper l\'ADN à un endroit choisi (« ciseaux génétiques »). Prix Nobel de chimie 2020.', 2012, 'reelle', 4, NULL, 2, 'Couper et modifier l\'ADN à un endroit choisi, pour étudier ou corriger un gène.'),
(6, 'Mains imprimées en 3D en libre accès (réseau e-NABLE)', 'Après la Robohand (décembre 2012), les plans d\'une main mécanique imprimable en 3D sont publiés en libre accès en janvier 2013 ; en juillet 2013 naît e-NABLE, réseau de bénévoles qui impriment et offrent ces mains (près de 5 000 bénévoles en 2015).', 2013, 'reelle', 3, NULL, 6, 'Équiper gratuitement les enfants et adultes nés sans doigts ou amputés : 50 à 300 € de matériaux, contre jusqu\'à plusieurs milliers d\'euros pour une prothèse classique.'),
(7, 'Atterrissage du premier étage réutilisable Falcon 9', 'Le 21 décembre 2015 (heure de Floride), le premier étage d\'une fusée Falcon 9 de SpaceX revient se poser à la verticale à Cap Canaveral après avoir placé 11 satellites en orbite. Première pour un lanceur orbital : la fusée devient réutilisable.', 2015, 'reelle', 4, NULL, 3, 'Récupérer et réutiliser le premier étage de la fusée au lieu de le perdre à chaque lancement, pour baisser le coût d\'accès à l\'espace.'),
(8, 'Premiers réseaux 5G commerciaux à l\'échelle d\'un pays', 'Le 3 avril 2019 à 23 h, les 3 opérateurs sud-coréens (KT, SK Telecom, LG Uplus) ouvrent les premiers réseaux mobiles 5G commerciaux d\'un pays entier, le même jour que Verizon aux États-Unis (2 villes).', 2019, 'reelle', 4, NULL, 5, 'Faire passer plus de données, plus vite et avec moins de délai (latence) sur les réseaux mobiles.'),
(9, 'Vaccin à ARN messager contre la Covid-19 (Comirnaty)', 'Le 21 décembre 2020, la Commission européenne autorise le vaccin de BioNTech et Pfizer, premier vaccin contre la Covid-19 autorisé dans l\'UE, conçu avec la technologie de l\'ARN messager. Efficacité de 95 % dans l\'essai clinique (environ 44 000 participants).', 2020, 'reelle', 5, NULL, 2, 'Protéger la population contre la Covid-19 en pleine pandémie.'),
(10, 'Enzyme qui recycle le plastique PET en nouvelles bouteilles', 'Le 8 avril 2020, le Toulouse Biotechnology Institute (laboratoire public INSA, INRAE, CNRS) et la société Carbios publient dans Nature une enzyme modifiée qui décompose 90 % du PET en 10 heures ; les briques obtenues refont du PET neuf, moulé en bouteilles.', 2020, 'reelle', 3, NULL, 4, 'Recycler les bouteilles et emballages en PET en plastique neuf de même qualité, pour réduire les déchets plastiques.'),
(11, 'Robot quadrupède Spot mis en vente', 'Le 16 juin 2020, Boston Dynamics met en vente aux États-Unis Spot, robot à 4 pattes qui monte les escaliers et passe sur les terrains accidentés, au prix de départ de 74 500 dollars (environ 66 300 euros).', 2020, 'reelle', 3, NULL, 1, 'Aider ou remplacer l\'humain dans les tâches pénibles ou dangereuses : inspection de sites industriels, chantiers, lieux à risque.'),
(12, 'Télescope spatial James Webb', 'Le 25 décembre 2021, une fusée Ariane 5 lance depuis Kourou (Guyane) le télescope James Webb de la NASA, de l\'ESA et de l\'Agence spatiale canadienne, doté d\'un miroir de 6,5 m qui observe en infrarouge.', 2021, 'reelle', 4, NULL, 3, 'Voir la lumière des toutes premières galaxies et étudier les planètes qui tournent autour d\'autres étoiles.'),
(13, 'Ignition de fusion nucléaire au National Ignition Facility', 'Le 5 décembre 2022, le National Ignition Facility (laboratoire Lawrence Livermore, États-Unis) obtient pour la première fois plus d\'énergie de fusion (3,15 MJ) que l\'énergie laser envoyée sur la cible (2,05 MJ), soit un gain d\'environ 1,5.', 2022, 'reelle', 3, NULL, 5, 'Prouver qu\'une réaction de fusion peut produire plus d\'énergie qu\'on ne lui en fournit, première étape vers une électricité propre.'),
(14, 'Premier implant cérébral Neuralink chez l\'humain', 'Le 28 janvier 2024, Neuralink pose son implant cérébral (64 fils très fins insérés par un robot) chez un premier patient tétraplégique, qui pilote ensuite un ordinateur par la pensée (échecs en ligne, jeu vidéo).', 2024, 'reelle', 3, NULL, 2, 'Permettre aux personnes paralysées de contrôler un ordinateur ou un téléphone par la pensée.'),
(15, 'IRM Iseult, la plus puissante au monde (11,7 teslas)', 'Le 2 avril 2024, le CEA dévoile les premières images de cerveau humain de l\'IRM Iseult (centre NeuroSpin) : champ de 11,7 teslas contre 1,5 à 3 teslas à l\'hôpital, résolution de 0,2 mm obtenue en 4 minutes environ.', 2024, 'reelle', 3, NULL, 2, 'Voir le cerveau vivant avec une précision jusqu\'à 10 fois plus grande, pour mieux comprendre et soigner Alzheimer, Parkinson et d\'autres maladies du cerveau.'),
(16, 'Euro numérique en circulation', 'Projection fictive. La BCE met en circulation l\'euro numérique, monnaie publique émise par les banques centrales et utilisable sur téléphone, en complément des billets. Base réelle : pilote prévu mi-2027 et émission possible en 2029 si le règlement européen est adopté en 2026 ; coût de développement estimé à 1,3 milliard d\'euros.', 2029, 'fictive', 3, NULL, 6, 'Payer partout dans la zone euro (magasin, Internet, entre particuliers, même hors ligne) avec une monnaie publique numérique, en complément des espèces.'),
(17, 'Réseau mobile 6G grand public', 'Projection fictive. Les premiers réseaux 6G ouvrent au grand public, avec la réactivité nécessaire à la réalité étendue et aux usines automatisées. Base réelle : cadre IMT-2030 de l\'UIT (décembre 2023) ; premières normes 3GPP attendues début 2029.', 2030, 'fictive', 4, NULL, 5, 'Connecter des milliards d\'objets (usines, véhicules, capteurs) avec un réseau plus rapide et plus réactif que la 5G.'),
(18, 'Voiture électrique à batterie solide : 1 000 km et recharge en 10 minutes', 'Projection fictive. Les batteries « tout solide » équipent des voitures électriques de série : 1 000 km d\'autonomie et 80 % de charge en 10 minutes. Base réelle : Toyota vise une production en 2027-2028 (1 000 km, 80 % en 10 min ou moins) ; Samsung SDI vise une production de masse en 2027 (environ 965 km, recharge en 9 min, coût encore élevé).', 2030, 'fictive', 4, NULL, 5, 'Rouler 1 000 km et recharger en 10 minutes, pour lever les freins d\'autonomie et d\'attente de la voiture électrique.'),
(19, 'Lunettes de réalité augmentée qui remplacent le smartphone', 'Projection fictive. Des lunettes légères affichent messages, itinéraires et assistant IA dans le champ de vision ; une partie des utilisateurs abandonne le smartphone. Base réelle : prototype Orion de Meta présenté en septembre 2024 (environ 10 000 dollars l\'unité, non commercialisé).', 2031, 'fictive', 5, NULL, 5, 'Avoir l\'information et l\'assistant IA devant les yeux, sans sortir son téléphone.'),
(20, 'Taxis volants électriques en service régulier', 'Projection fictive. Des aéronefs électriques à décollage vertical transportent des passagers entre aéroports et centres-villes dans plusieurs métropoles, dont Paris. Base réelle : Joby prévoit ses premiers vols passagers à Dubaï en 2026, sans certification américaine à fin 2025 ; à Paris, Volocopter a renoncé aux vols pendant les JO 2024, faute de moteurs certifiés.', 2032, 'fictive', 3, NULL, 5, 'Traverser une grande ville ou rejoindre l\'aéroport en quelques minutes, au-dessus des embouteillages.'),
(21, 'Ordinateur quantique tolérant aux erreurs', 'Projection fictive. Un ordinateur quantique corrige ses propres erreurs et exécute des calculs utiles hors de portée des supercalculateurs (chimie, matériaux). Base réelle : feuille de route IBM, Starling en 2029 (200 qubits logiques) puis Blue Jay en 2033 (2 000 qubits logiques).', 2033, 'fictive', 4, NULL, 5, 'Faire des calculs impossibles pour les supercalculateurs, par exemple simuler des molécules pour créer médicaments et matériaux.'),
(22, 'Robot humanoïde d\'aide à domicile', 'Projection fictive. Un robot humanoïde autonome aide les personnes âgées chez elles : ménage, repas, rappels de médicaments, alerte en cas de chute. Base réelle : robot NEO de 1X, en précommande depuis octobre 2025 à 20 000 dollars (ou 430 euros par mois) et encore partiellement téléopéré.', 2034, 'fictive', 4, NULL, 1, 'Aider les personnes âgées à rester chez elles plus longtemps, en sécurité.'),
(23, 'Thérapies CRISPR courantes contre les maladies génétiques', 'Projection fictive. Les thérapies par édition du génome CRISPR deviennent des traitements courants pour plusieurs maladies génétiques. Base réelle : Casgevy, premier médicament CRISPR, autorisé aux États-Unis le 8 décembre 2023 puis dans l\'UE le 9 février 2024 ; 28 patients drépanocytaires sur 29 sans crise douloureuse pendant au moins 12 mois.', 2035, 'fictive', 4, NULL, 2, 'Guérir une maladie génétique (drépanocytose, bêta-thalassémie) en un seul traitement au lieu de soins à vie.'),
(24, 'Viande cultivée au prix de la viande d\'élevage', 'Projection fictive. La viande issue de cellules cultivées en bioréacteur atteint le même prix que la viande d\'élevage et entre dans les cantines. Base réelle : ventes autorisées à Singapour (décembre 2020) puis aux États-Unis (juin 2023).', 2036, 'fictive', 4, NULL, 4, 'Nourrir la population avec de la vraie viande, sans abattage et avec moins de terres et d\'émissions qu\'avec l\'élevage.'),
(25, 'Implant cérébral qui rend la parole', 'Projection fictive. Un implant cérébral sans fil, posé en routine, transforme en voix les mots que la personne paralysée essaie de prononcer. Base réelle : UCSF (2023, Nature), près de 80 mots par minute avec un avatar parlant ; UC Davis (2024, New England Journal of Medicine), jusqu\'à 97 % de précision chez un patient atteint de SLA.', 2037, 'fictive', 3, NULL, 2, 'Redonner la parole aux personnes paralysées ou atteintes de SLA (maladie de Charcot).'),
(26, 'Premier organe imprimé en 3D greffé', 'Projection fictive. Un rein bio-imprimé à partir des cellules du patient est greffé pour la première fois, sans traitement anti-rejet. Base réelle : programme PRINT de l\'agence américaine ARPA-H (lancé en mars 2024) pour imprimer reins, foies et cœurs ; selon l\'Inserm (2022), la bio-impression reste à ses débuts.', 2038, 'fictive', 3, NULL, 2, 'Réduire l\'attente de greffe : aux États-Unis, 120 000 personnes attendent un organe pour 45 000 greffes par an.'),
(27, 'Première centrale à fusion reliée au réseau électrique', 'Projection fictive. Une centrale à fusion fournit pour la première fois de l\'électricité en continu au réseau. Base réelle : centrale ARC de Commonwealth Fusion Systems (400 MW, Virginie) annoncée pour le début des années 2030, Google ayant réservé 200 MW ; ITER prévoit ses premières réactions deutérium-tritium à partir de 2039.', 2040, 'fictive', 5, NULL, 5, 'Produire une électricité abondante sans CO2 (une centrale ARC alimenterait environ 150 000 foyers).'),
(28, 'Première biosignature détectée sur une exoplanète', 'Projection fictive. Le télescope géant ELT (39 m, Chili) et son spectrographe ANDES repèrent dans l\'atmosphère d\'une planète proche un mélange de gaz difficile à expliquer sans vie. Base réelle : première lumière de l\'ELT prévue en mars 2029 ; ANDES (120 M€) conçu pour chercher des biosignatures.', 2042, 'fictive', 4, NULL, 3, 'Savoir si la vie existe ailleurs que sur Terre.'),
(29, 'Premiers humains sur Mars', 'Projection fictive. Quatre astronautes se posent sur Mars après plusieurs mois de voyage et y séjournent quelques semaines. Base réelle : architecture « Moon to Mars » de la NASA ; Starship de SpaceX, premier vol non habité vers Mars annoncé pour fin 2026.', 2044, 'fictive', 5, NULL, 3, 'Explorer Mars sur place, y chercher des traces de vie passée et tester la vie humaine hors de la Terre.'),
(30, 'Intelligence artificielle générale', 'Projection fictive. Une IA apprend n\'importe quelle tâche intellectuelle et égale l\'humain sur la plupart d\'entre elles, sous le contrôle d\'autorités de sûreté internationales. Base réelle : Google DeepMind juge une IA générale « plausible » d\'ici 2030 (avril 2025) ; OpenAI en a fait sa mission ; des experts jugent la notion trop floue pour être mesurée.', 2046, 'fictive', 5, NULL, 1, 'Accélérer la recherche sur les grands défis (diagnostic médical, médicaments, climat) avec une IA aussi capable que l\'humain sur la plupart des tâches intellectuelles.');

-- --------------------------------------------------------

--
-- Structure de la table `innovation_source`
--

CREATE TABLE `innovation_source` (
  `id_innovation` int(10) UNSIGNED NOT NULL,
  `id_source` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `innovation_source`
--

INSERT INTO `innovation_source` (`id_innovation`, `id_source`) VALUES
(1, 1),
(1, 2),
(2, 3),
(2, 4),
(3, 5),
(3, 6),
(4, 7),
(4, 8),
(5, 9),
(5, 10),
(6, 11),
(6, 12),
(7, 13),
(7, 14),
(8, 15),
(8, 16),
(9, 17),
(9, 18),
(10, 19),
(10, 20),
(11, 21),
(11, 22),
(12, 23),
(12, 24),
(13, 25),
(13, 26),
(14, 27),
(14, 28),
(15, 29),
(15, 30),
(16, 31),
(16, 32),
(17, 33),
(17, 34),
(18, 35),
(18, 36),
(19, 37),
(19, 38),
(20, 39),
(20, 40),
(21, 41),
(21, 42),
(22, 43),
(22, 44),
(23, 45),
(23, 46),
(24, 47),
(24, 48),
(25, 49),
(25, 50),
(26, 51),
(26, 52),
(27, 53),
(27, 54),
(28, 55),
(28, 56),
(29, 57),
(29, 58),
(30, 59),
(30, 60);

-- --------------------------------------------------------

--
-- Structure de la table `media`
--

CREATE TABLE `media` (
  `id_media` int(10) UNSIGNED NOT NULL,
  `url_media` varchar(500) NOT NULL,
  `type_media` enum('image','video','audio') NOT NULL DEFAULT 'image',
  `texte_alternatif` varchar(255) DEFAULT NULL,
  `id_innovation` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `question`
--

CREATE TABLE `question` (
  `id_question` int(10) UNSIGNED NOT NULL,
  `enonce` text NOT NULL,
  `explication` text DEFAULT NULL,
  `difficulte` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `id_domaine` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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

CREATE TABLE `reponse` (
  `id_reponse` int(10) UNSIGNED NOT NULL,
  `texte_reponse` varchar(255) NOT NULL,
  `est_correcte` tinyint(1) NOT NULL DEFAULT 0,
  `id_question` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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

CREATE TABLE `salle` (
  `id_salle` int(10) UNSIGNED NOT NULL,
  `nom_salle` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `id_domaine` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `salle`
--

INSERT INTO `salle` (`id_salle`, `nom_salle`, `description`, `id_domaine`) VALUES
(1, 'Intelligence artificielle', 'De l\'apprentissage profond aux modèles frugaux et photoniques de 2046.', 3),
(2, 'Médecine et santé', 'CRISPR, vaccins à ARNm, médecine régénérative et longévité humaine.', 1),
(3, 'Espace et exploration', 'Du télescope James Webb aux serres autonomes sur la Lune et Mars.', 4),
(4, 'Environnement', 'Énergies propres, bio-cimentation marine et régénération des écosystèmes.', 5),
(5, 'Sciences et technologies', 'Informatique quantique, nouveaux matériaux et énergie de fusion.', 6),
(6, 'Société et humanité', 'Communs numériques, accessibilité universelle et innovations solidaires.', 7),
(7, 'Hasard', 'Les grandes découvertes faites par accident.', 8);

-- --------------------------------------------------------

--
-- Structure de la table `source`
--

CREATE TABLE `source` (
  `id_source` int(10) UNSIGNED NOT NULL,
  `titre_source` varchar(255) NOT NULL,
  `url_source` varchar(500) DEFAULT NULL,
  `auteur` varchar(150) DEFAULT NULL,
  `date_publication` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `source`
--

INSERT INTO `source` (`id_source`, `titre_source`, `url_source`, `auteur`, `date_publication`) VALUES
(1, 'Our Origins', 'https://aws.amazon.com/about-aws/our-origins/', 'Amazon Web Services', NULL),
(2, 'How Amazon EC2 grew from a notion into a foundational element of cloud computing', 'https://techcrunch.com/2021/08/28/how-amazon-ec2-grew-from-a-notion-into-a-foundational-element-of-cloud-computing/', 'TechCrunch (Ron Miller)', '2021-08-28'),
(3, 'Apple réinvente le téléphone avec iPhone', 'https://www.apple.com/fr/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/', 'Apple', '2007-01-09'),
(4, 'The iPhone is 10 years old. Watch as Steve Jobs unveils the very first', 'https://www.weforum.org/stories/2017/01/the-iphone-is-10-years-old-watch-as-steve-jobs-unveils-the-very-first/', 'Forum économique mondial', '2017-01-09'),
(5, 'Le bitcoin (ABC de l\'économie)', 'https://www.banque-france.fr/system/files/2024-08/le-bitcoin.pdf', 'Banque de France', NULL),
(6, 'Qu\'est-ce que le Bitcoin Genesis Block ? Comment tout a commencé', 'https://decrypt.co/fr/resources/quest-ce-que-le-bitcoin-genesis-block-comment-tout-a-commence', 'Decrypt', '2021-02-10'),
(7, 'Opening of Hywind – the world\'s first full-scale floating wind turbine', 'https://www.regjeringen.no/no/aktuelt/opening-of-hywind--the-worlds-first-full/id576658/', 'Gouvernement norvégien (ministère du Pétrole et de l\'Énergie)', '2009-09-10'),
(8, 'La première éolienne offshore flottante au monde', 'https://www.batiweb.com/actualites/developpement-durable/la-premiere-eolienne-offshore-flottante-au-monde-13641', 'Batiweb', '2009-09-14'),
(9, 'Jennifer Doudna and Emmanuelle Charpentier\'s Experiment About the CRISPR/cas 9 System\'s Role in Adaptive Bacterial Immunity (2012)', 'https://embryo.asu.edu/pages/jennifer-doudna-and-emmanuelle-charpentiers-experiment-about-crisprcas-9-systems-role-adaptive', 'Arizona State University', '2017-10-19'),
(10, 'The Nobel Prize in Chemistry 2020', 'https://www.nobelprize.org/prizes/chemistry/2020/summary/', 'Nobel Prize Outreach', NULL),
(11, 'About us', 'https://enablingthefuture.org/about/', 'e-NABLE (Enabling The Future)', NULL),
(12, 'Un premier français équipé d\'une main imprimée en 3D', 'https://www.3dnatives.com/francais-main-imprimee-3d-17082015', '3Dnatives (Alex M.)', '2015-08-17'),
(13, '45th SW launches ORBCOMM, lands first stage booster', 'https://www.af.mil/News/Article-Display/Article/637696/45th-sw-launches-orbcomm-lands-first-stage-booster', 'US Air Force (45th Space Wing)', '2015-12-22'),
(14, 'SpaceX Falcon 9 Returns to Flight, Sticks Landing at Cape Canaveral', 'https://www.planetary.org/articles/20151221-spacex-rtf-sticks-landing', 'The Planetary Society', '2015-12-21'),
(15, 'Big day for commercial 5G in U.S. and South Korea', 'https://www.ericsson.com/en/news/2019/4/commercial-5g-in-us-and-south-korea', 'Ericsson', '2019-04-04'),
(16, 'La Corée du Sud devient le premier pays à lancer officiellement la 5G', 'https://siecledigital.fr/2019/04/08/la-coree-du-sud-devient-le-premier-pays-a-lancer-officiellement-la-5g/', 'Siècle Digital (Valentin Cimino)', '2019-04-08'),
(17, 'EMA recommends first COVID-19 vaccine for authorisation in the EU', 'https://www.ema.europa.eu/en/news/ema-recommends-first-covid-19-vaccine-authorisation-eu', 'Agence européenne des médicaments (EMA)', '2020-12-21'),
(18, 'Décision d\'exécution de la Commission du 21.12.2020 portant autorisation de mise sur le marché conditionnelle (Comirnaty)', 'https://ec.europa.eu/health/documents/community-register/2020/20201221150522/dec_150522_fr.pdf', 'Commission européenne', '2020-12-21'),
(19, 'Development of a new enzyme for the recycling of PET plastic waste into new bottles', 'https://www.inrae.fr/en/news/development-new-enzyme-recycling-pet-plastic-waste-new-bottles', 'INRAE', '2020-04-09'),
(20, 'An engineered PET depolymerase to break down and recycle plastic bottles (Nature, vol. 580)', 'https://www.inrae.fr/sites/default/files/an_engineered_pet-depolymerase_to_break_down_and_recycle_plastic_bottles.pdf', 'Tournier et al. (TBI, Carbios)', '2020-04-08'),
(21, 'Boston Dynamics Launches Commercial Sales of Spot Robot', 'https://bostondynamics.com/news/boston-dynamics-launches-commercial-sales-of-spot-robot/', 'Boston Dynamics', '2020-06-16'),
(22, 'Boston Dynamics : le robot Spot désormais disponible à la vente aux États-Unis', 'https://siecledigital.fr/2020/06/17/boston-dynamics-ouvre-son-robot-spot-a-la-vente-aux-etats-unis/', 'Siècle Digital (Joana Pimenta)', '2020-06-17'),
(23, 'NASA\'s Webb Telescope Launches to See First Galaxies, Distant Worlds', 'https://science.nasa.gov/missions/webb/nasas-webb-telescope-launches-to-see-first-galaxies-distant-worlds', 'NASA', '2021-12-25'),
(24, 'N° 45–2021: Webb liftoff on Ariane 5 to unlock secrets of the Universe', 'https://esa.int/Newsroom/Press_Releases/Webb_liftoff_on_Ariane_5_to_unlock_secrets_of_the_Universe', 'Agence spatiale européenne (ESA)', '2021-12-25'),
(25, 'DOE National Laboratory Makes History by Achieving Fusion Ignition', 'https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition', 'Département de l\'Énergie des États-Unis (DOE)', '2022-12-12'),
(26, 'Une étape sur la voie de la fusion nucléaire par laser (Reflets de la physique n° 83)', 'https://www.refletsdelaphysique.fr/articles/refdp/pdf/2026/01/refdp202683p22.pdf', 'Société française de physique', NULL),
(27, 'PRIME Study Progress Update', 'https://neuralink.com/blog/prime-study-progress-update', 'Neuralink', '2024-04-12'),
(28, 'Elon Musk affirme que Neuralink a posé un premier implant cérébral sur un humain', 'https://fr.euronews.com/next/2024/01/30/elon-musk-affirme-que-neuralink-a-pose-un-premier-implant-cerebral-sur-un-humain', 'Euronews (Pascale Davies)', '2024-01-30'),
(29, 'A world premiere: the living brain imaged with unrivaled clarity thanks to the world\'s most powerful MRI machine', 'https://www.cea.fr/english/Pages/News/world-premiere-living-brain-imaged-with-unrivaled-clarity-thanks-to-world-most-powerful-MRI-machine.aspx', 'CEA', '2024-04-02'),
(30, 'Le cerveau dévoilé par l\'IRM le plus puissant de la planète', 'https://www.info.gouv.fr/actualite/le-cerveau-devoile-par-lirm-le-plus-puissant-de-la-planete', 'Gouvernement français (info.gouv.fr)', '2024-04-04'),
(31, 'L\'Eurosystème ouvre la prochaine étape du projet d\'euro numérique', 'https://ecb.europa.eu/press/pr/date/2025/html/ecb.pr251030~8c5b5beef0.fr.html', 'Banque centrale européenne (BCE)', '2025-10-30'),
(32, 'L\'euro numérique', 'https://www.banque-france.fr/fr/strategie-monetaire/moyens-de-paiement/leuro-numerique', 'Banque de France', NULL),
(33, 'ITU advances the development of IMT-2030 for 6G mobile technologies', 'https://www.itu.int/en/mediacentre/Pages/PR-2023-12-01-IMT-2030-for-6G-mobile-technologies.aspx', 'Union internationale des télécommunications (UIT)', '2023-12-01'),
(34, '6G standardization timeline, key milestones, and RAN decisions', 'https://www.ericsson.com/en/blog/2026/6/6g-standardization-key-milestones-and-ran-decisions', 'Ericsson', NULL),
(35, 'Toyota Teases Solid-State Batteries in 2027', 'https://spectrum.ieee.org/toyota-solid-state-battery-2665713111', 'IEEE Spectrum (Lawrence Ulrich)', '2023-09-26'),
(36, 'Des batteries très longue durée chez Samsung, bientôt dans votre voiture « super premium »', 'https://www.journaldugeek.com/2024/08/12/des-batteries-tres-longue-duree-chez-samsung-bientot-dans-votre-voiture-super-premium/', 'Journal du Geek', '2024-08-12'),
(37, 'Introducing Orion, Our First True Augmented Reality Glasses', 'https://about.fb.com/news/2024/09/introducing-orion/', 'Meta', '2024-09-25'),
(38, 'Meta offers a glimpse through its supposed iPhone killer: Orion', 'https://techcrunch.com/2024/09/28/meta-offers-a-glimpse-through-its-supposed-iphone-killer-orion', 'TechCrunch (Maxwell Zeff)', '2024-09-28'),
(39, 'First Air Taxi Service to Launch in Dubai in 2026', 'https://spectrum.ieee.org/joby-air-taxi', 'IEEE Spectrum (Elan Head)', '2025-12-28'),
(40, 'JO-2024 : pas de « taxis volants » à Paris pendant les Jeux, faute de certification', 'https://www.linfodurable.fr/environnement/jo-2024-pas-de-taxis-volants-paris-pendant-les-jeux-faute-de-certification-46477', 'L\'info durable (AFP)', '2024-08-08'),
(41, 'IBM lays out clear path to fault-tolerant quantum computing', 'https://www.ibm.com/quantum/blog/large-scale-ftqc', 'IBM', '2025-06-10'),
(42, 'Le plan d\'IBM pour des ordinateurs quantiques « à grande échelle et tolérants aux erreurs »', 'https://next.ink/187929/le-plan-dibm-pour-des-ordinateurs-quantiques-a-grande-echelle-et-tolerants-aux-erreurs/', 'Next', '2025-06-16'),
(43, '1X NEO Home Robot Order Today', 'https://1x.tech/discover/neo-home-robot', '1X Technologies', '2025-10-28'),
(44, 'Voici Neo, le premier robot humanoïde domestique qui peut (presque) tout faire chez vous pour 430 euros par mois', 'https://www.futura-sciences.com/tech/actualites/robotique-voici-neo-premier-robot-humanoide-domestique-peut-presque-tout-faire-chez-vous-430-euros-mois-126977', 'Futura-Sciences', '2025-10-30'),
(45, 'FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease', 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease', 'Food and Drug Administration (FDA, États-Unis)', '2023-12-08'),
(46, 'Casgevy (exagamglogene autotemcel) – EPAR', 'https://www.ema.europa.eu/en/medicines/human/EPAR/casgevy', 'Agence européenne des médicaments (EMA)', NULL),
(47, 'World\'s first regulatory approval for cultivated meat begins \'new space race for the future of food\'', 'https://gfieurope.org/blog/worlds-first-regulatory-approval-for-cultivated-meat-begins-new-space-race-for-the-future-of-food/', 'Good Food Institute Europe', '2020-12-02'),
(48, 'Federal regulation (cultivated meat)', 'https://cultivatedmeat.ucdavis.edu/federal-regulation', 'Université de Californie à Davis', NULL),
(49, 'New brain-computer interface allows man with ALS to \'speak\' again', 'https://health.ucdavis.edu/welcome/news/headlines/new-brain-computer-interface-allows-man-with-als-to-speak-again/2024/08', 'UC Davis Health', '2024-08-14'),
(50, 'How Artificial Intelligence Gave a Paralyzed Woman Her Voice Back', 'https://www.ucsf.edu/news/2023/08/425986/how-artificial-intelligence-gave-paralyzed-woman-her-voice-back', 'Université de Californie à San Francisco (UCSF)', '2023-08-23'),
(51, 'ARPA-H launches program to bioprint organs on demand', 'https://arpa-h.gov/news-and-events/arpa-h-launches-program-bioprint-organs-demand', 'ARPA-H (ministère de la Santé des États-Unis)', '2024-03-27'),
(52, 'Down to the Bare Bones of Regenerative Medicine', 'https://www.inserm.fr/en/news/down-to-the-bare-bones-of-regenerative-medicine/', 'Inserm', '2022-09-16'),
(53, 'MIT spinout Commonwealth Fusion Systems unveils plans for the world\'s first fusion power plant', 'https://news.mit.edu/2024/commonwealth-fusion-systems-unveils-worlds-first-fusion-power-plant-1217', 'MIT News (Zach Winn)', '2024-12-17'),
(54, 'Google signs up for power from future fusion plant', 'https://world-nuclear-news.org/articles/google-backs-fusion-power', 'World Nuclear News', '2025-07-01'),
(55, 'Telescope first light for ESO\'s Extremely Large Telescope now planned for March 2029', 'https://eso.org/public/announcements/ann25001/', 'ESO', '2025-03-14'),
(56, 'ANDES, le spectrographe qui traquera la vie dans l\'Univers', 'https://www.unige.ch/medias/2024-2/spectrographe-andes', 'Université de Genève', '2024-06-05'),
(57, 'Why Moon and Mars? How NASA\'s Moon to Mars Architecture Paves the Way to Mars', 'https://ntrs.nasa.gov/citations/20250009282', 'NASA', '2025-09-29'),
(58, 'Elon Musk promet un voyage vers Mars en 2026… mais son Starship est-il vraiment prêt ?', 'https://www.futura-sciences.com/sciences/actualites/astronautique-elon-musk-promet-voyage-vers-mars-2026-mais-son-starship-il-vraiment-pret-129787/', 'Futura-Sciences', '2026-01-05'),
(59, 'Taking a responsible path to AGI', 'https://deepmind.google/discover/blog/taking-a-responsible-path-to-agi/', 'Google DeepMind', '2025-04-02'),
(60, 'Google DeepMind 145-page paper predicts AGI will match human skills by 2030 — and warns of existential threats', 'https://fortune.com/2025/04/04/google-deeepmind-agi-ai-2030-risk-destroy-humanity/', 'Fortune (Beatrice Nolan)', '2025-04-04');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `daniel_innovation`
--
ALTER TABLE `daniel_innovation`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `daniel_source`
--
ALTER TABLE `daniel_source`
  ADD PRIMARY KEY (`id_innovation`);

--
-- Index pour la table `domaine`
--
ALTER TABLE `domaine`
  ADD PRIMARY KEY (`id_domaine`),
  ADD UNIQUE KEY `nom_domaine` (`nom_domaine`);

--
-- Index pour la table `innovation`
--
ALTER TABLE `innovation`
  ADD PRIMARY KEY (`id_innovation`),
  ADD KEY `id_salle` (`id_salle`);

--
-- Index pour la table `innovation_source`
--
ALTER TABLE `innovation_source`
  ADD PRIMARY KEY (`id_innovation`,`id_source`),
  ADD KEY `id_source` (`id_source`);

--
-- Index pour la table `media`
--
ALTER TABLE `media`
  ADD PRIMARY KEY (`id_media`),
  ADD KEY `id_innovation` (`id_innovation`);

--
-- Index pour la table `question`
--
ALTER TABLE `question`
  ADD PRIMARY KEY (`id_question`),
  ADD KEY `id_domaine` (`id_domaine`);

--
-- Index pour la table `reponse`
--
ALTER TABLE `reponse`
  ADD PRIMARY KEY (`id_reponse`),
  ADD KEY `id_question` (`id_question`);

--
-- Index pour la table `salle`
--
ALTER TABLE `salle`
  ADD PRIMARY KEY (`id_salle`),
  ADD KEY `id_domaine` (`id_domaine`);

--
-- Index pour la table `source`
--
ALTER TABLE `source`
  ADD PRIMARY KEY (`id_source`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `domaine`
--
ALTER TABLE `domaine`
  MODIFY `id_domaine` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `innovation`
--
ALTER TABLE `innovation`
  MODIFY `id_innovation` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT pour la table `media`
--
ALTER TABLE `media`
  MODIFY `id_media` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `question`
--
ALTER TABLE `question`
  MODIFY `id_question` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `reponse`
--
ALTER TABLE `reponse`
  MODIFY `id_reponse` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT pour la table `salle`
--
ALTER TABLE `salle`
  MODIFY `id_salle` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `source`
--
ALTER TABLE `source`
  MODIFY `id_source` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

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
