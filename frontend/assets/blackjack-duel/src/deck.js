/**
 * deck.js — Le sabot de cartes (le "shoe" des casinos).
 *
 * Rôle : créer, mélanger et distribuer les cartes, et savoir à tout moment
 * quelles cartes restent dans le sabot. C'est cette dernière information
 * que l'IA utilise pour calculer des probabilités exactes.
 *
 * Aucun accès au DOM ici : ce fichier ne fait que de la logique.
 */
(function (BJ) {
  'use strict';

  /** Les 4 couleurs, avec leur nom lisible (pour les lecteurs d'écran). */
  const SUITS = [
    { symbol: '♠', name: 'pique', red: false },
    { symbol: '♥', name: 'cœur', red: true },
    { symbol: '♦', name: 'carreau', red: true },
    { symbol: '♣', name: 'trèfle', red: false },
  ];

  /** Les 13 rangs. `value` = valeur au blackjack (l'As vaut 1 ou 11, on stocke 1). */
  const RANKS = [
    { label: 'A', name: 'As', value: 1 },
    { label: '2', name: 'Deux', value: 2 },
    { label: '3', name: 'Trois', value: 3 },
    { label: '4', name: 'Quatre', value: 4 },
    { label: '5', name: 'Cinq', value: 5 },
    { label: '6', name: 'Six', value: 6 },
    { label: '7', name: 'Sept', value: 7 },
    { label: '8', name: 'Huit', value: 8 },
    { label: '9', name: 'Neuf', value: 9 },
    { label: '10', name: 'Dix', value: 10 },
    { label: 'V', name: 'Valet', value: 10 },
    { label: 'D', name: 'Dame', value: 10 },
    { label: 'R', name: 'Roi', value: 10 },
  ];

  /** Nom complet d'une carte, ex. "Roi de cœur". */
  function cardName(card) {
    return card.rank.name + ' de ' + card.suit.name;
  }

  /**
   * Mélange de Fisher-Yates : chaque ordre possible a exactement
   * la même probabilité (contrairement au fameux sort(() => Math.random() - 0.5)).
   */
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  class Shoe {
    /**
     * @param {number} decks       Nombre de jeux de 52 cartes (6 comme au casino).
     * @param {number} penetration Part du sabot jouée avant de re-mélanger (0.75 = 75 %).
     */
    constructor(decks = 6, penetration = 0.75) {
      this.decks = decks;
      this.penetration = penetration;
      this.reset();
    }

    /** Reconstitue et mélange un sabot complet. */
    reset() {
      this.cards = [];
      for (let d = 0; d < this.decks; d++) {
        for (const suit of SUITS) {
          for (const rank of RANKS) {
            this.cards.push({ suit, rank, value: rank.value });
          }
        }
      }
      shuffle(this.cards);
      this.total = this.cards.length;
    }

    /**
     * Place des cartes choisies sur le dessus du sabot (utilisé par le tutoriel
     * pour une première manche toujours pédagogique). Les cartes sont retirées
     * du sabot puis remises dessus : la composition reste exacte.
     * @param {number[]} values Valeurs dans l'ordre où elles seront tirées.
     */
    stack(values) {
      const picked = values.map((v) => {
        const i = this.cards.findIndex((c) => c.value === v);
        return this.cards.splice(i, 1)[0];
      });
      // pop() tire la dernière carte : on empile donc dans l'ordre inverse.
      for (let i = picked.length - 1; i >= 0; i--) this.cards.push(picked[i]);
    }

    /** Vrai quand on a dépassé la limite de pénétration : il faut re-mélanger. */
    needsShuffle() {
      return this.cards.length < this.total * (1 - this.penetration);
    }

    /** Tire la carte du dessus. */
    draw() {
      if (this.cards.length === 0) this.reset();
      return this.cards.pop();
    }

    /**
     * Composition des cartes encore inconnues pour quelqu'un.
     * Retourne un tableau `counts` où counts[v] = nombre de cartes de valeur v (1 à 10).
     * @param {Array} hiddenCards Cartes déjà tirées mais que cette personne ne voit pas
     *                            (ex. la carte cachée du joueur pour l'IA) : pour elle,
     *                            elles sont toujours "dans le sabot".
     */
    unknownComposition(hiddenCards = []) {
      const counts = new Array(11).fill(0);
      for (const c of this.cards) counts[c.value]++;
      for (const c of hiddenCards) counts[c.value]++;
      return counts;
    }
  }

  BJ.Deck = { SUITS, RANKS, Shoe, cardName, shuffle };
})(window.BlackjackDuel = window.BlackjackDuel || {});
