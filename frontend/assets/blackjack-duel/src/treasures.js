/**
 * treasures.js — Les souvenirs du Musée des réussites de l'Humanité (sujet national 2026).
 *
 * Le casino est la « Salle du Hasard » du musée : on y célèbre les découvertes nées
 * de hasards heureux. Le voyageur revenu de 2046 sent ses souvenirs s'effacer :
 * chaque palier de jetons atteint SAUVE de l'oubli une aile de la Salle du Hasard
 * (découvertes faites PAR HASARD) et l'ajoute à sa collection.
 *
 * Pour adapter au musée de l'équipe : modifier cette liste (ou passer l'option
 * `treasures` à BlackjackDuel.mount). Champs :
 *   at      palier de jetons à atteindre
 *   id      identifiant unique
 *   icon    emoji affiché dans la vitrine
 *   year    année de la réussite
 *   title   nom du souvenir
 *   text    explication courte (2 phrases maximum)
 *   chip    (facultatif) jeton débloqué avec ce souvenir
 *   finale  (facultatif) dernier souvenir : easter egg
 */
(function (BJ) {
  'use strict';

  BJ.TREASURES = [
    {
      at: 1000,
      id: 'ciel',
      icon: '🌌',
      year: '2031',
      title: 'Aile du ciel : le radioamateur et l’exoplanète',
      text: 'En réglant mal son antenne, un radioamateur capte le reflet d’une planète couverte d’océan. Et en 2033, une comète venue d’un autre système solaire apparaît… sur un selfie.',
      chip: 500,
    },
    {
      at: 2000,
      id: 'origines',
      icon: '🦴',
      year: '2030',
      title: 'Aile des origines : le village sous le métro',
      text: 'Un tunnelier en panne s’arrête pile sur un village préhistorique intact. Et en 2036, des graines libérées par un glacier refont pousser des plantes disparues.',
      chip: 1000,
    },
    {
      at: 5000,
      id: 'planete',
      icon: '🌾',
      year: '2038',
      title: 'Aile de la planète : le riz qui a soif de rien',
      text: 'Une erreur de dosage dans une serre donne un riz qui consomme dix fois moins d’eau. À partir d’ici, Victoria applique les vraies règles du casino.',
    },
    {
      at: 10000,
      id: 'secret',
      icon: '🃏',
      year: '2046',
      title: 'Salle secrète : Victoria démissionne',
      text: 'Vous avez battu la banque, ce qui n’arrive même pas en 2046. Le portail doré de la Salle du Hasard s’ouvre sur la salle secrète de 2046.',
      finale: 'Victoria pose ses cartes : « Je démissionne. Je pars ouvrir un musée. »',
    },
  ];
})(window.BlackjackDuel = window.BlackjackDuel || {});
