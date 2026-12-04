/**
 * treasures.js — Les trésors du Musée des réussites de l'Humanité (sujet national 2026).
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
 *   title   nom du trésor
 *   text    explication courte (2 phrases maximum)
 *   chip    (facultatif) jeton débloqué avec ce trésor
 *   finale  (facultatif) dernier trésor : easter egg
 */
(function (BJ) {
  'use strict';

  BJ.TREASURES = [
    {
      at: 1000,
      id: 'ciel',
      icon: '🌌',
      year: '2007',
      title: 'Aile du ciel : un éclair venu de l’espace',
      text: 'En fouillant de vieilles données d’un radiotélescope, un étudiant tombe sur un flash radio de quelques millisecondes : le premier « sursaut radio rapide ». Personne ne cherchait ça.',
      chip: 500,
    },
    {
      at: 2000,
      id: 'origines',
      icon: '🦖',
      year: '2016',
      title: 'Aile des origines : une queue de dinosaure dans un bijou',
      text: 'Sur un marché de Birmanie, le paléontologue Lida Xing repère un morceau d’ambre vendu pour faire des bijoux. Dedans : la queue à plumes d’un petit dinosaure, vieille de 99 millions d’années.',
      chip: 1000,
    },
    {
      at: 5000,
      id: 'planete',
      icon: '🌍',
      year: '2018',
      title: 'Aile de la planète : l’enzyme qui mange le plastique',
      text: 'En étudiant une enzyme qui digère le plastique, des chercheurs la modifient par accident… et elle devient plus efficace. À partir d’ici, Victoria applique les vraies règles du casino.',
    },
    {
      at: 10000,
      id: 'secret',
      icon: '🔮',
      year: '2026',
      title: 'Salle secrète : le prompt originel',
      text: 'Le trésor le plus précieux du musée : le prompt qui vous a envoyé en 2046. Il disait exactement… « n’importe quoi ».',
      finale: 'Vous avez battu la banque, ce qui n’arrive même pas en 2046. Victoria pose ses cartes : « Je démissionne. Je pars ouvrir un musée. »',
    },
  ];
})(window.BlackjackDuel = window.BlackjackDuel || {});
