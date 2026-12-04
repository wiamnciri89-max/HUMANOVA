/**
 * tutorial.js — La main guidée, étape par étape.
 *
 * Chaque étape est une donnée :
 *  - text(s)  : texte court (s = état du jeu) ;
 *  - button   : libellé du bouton "suivant" (absent = on attend une action du joueur) ;
 *  - waitFor  : événements du jeu qui font passer à l'étape suivante ;
 *  - focus    : élément qui reçoit le focus clavier.
 *
 * Les cartes de cette main sont préparées (voir TUTORIAL_STACK dans game.js) :
 * 10 + 3 contre un 9, on tire un 5, la banque finit à 17. Le joueur gagne.
 * Doubler et Diviser sont désactivés pendant cette main (voir canDouble / canSplit dans game.js).
 */
(function (BJ) {
  'use strict';

  BJ.TUTORIAL_STEPS = [
    {
      id: 'bet',
      text: () => 'Glissez un jeton sur la case « Mise », puis appuyez sur « Jouer ».',
      waitFor: ['deal'],
      focus: '[data-chip="10"]',
    },
    {
      id: 'hit',
      text: (s) => 'Vous avez ' + s.playerHand.total + '. La banque montre un ' + s.dealer[0].rank.label +
        ' : avec sa carte cachée, elle aura souvent 19. ' + s.playerHand.total + ', c’est trop peu : cliquez sur « Tirer ».',
      waitFor: ['player-card', 'result'],
      focus: '[data-act="hit"]',
    },
    {
      id: 'stand',
      text: (s) => s.playerHand.total + ' ! Une carte de plus vous ferait souvent dépasser 21 (« sauter »). Cliquez sur « Rester ».',
      waitFor: ['dealer-turn', 'result'],
      focus: '[data-act="stand"]',
    },
    {
      id: 'dealer',
      text: (s) => 'Au tour de la banque, toujours en dernier : elle retourne sa carte cachée et tire jusqu’à ' + s.standOn + '.',
      waitFor: ['result'],
    },
    {
      id: 'end',
      text: (s) => (s.lastResult === 'win' ? 'Gagné, votre mise est doublée ! ' : 'Pas grave ! ') +
        'Bon à savoir : « Doubler » est malin avec 9, 10 ou 11, et « Diviser » sépare deux cartes pareilles en deux mains. Victoria vous le conseillera.',
      button: 'Jouer',
    },
  ];
})(window.BlackjackDuel = window.BlackjackDuel || {});
