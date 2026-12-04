/**
 * hand.js — Calcul de la valeur d'une main de blackjack.
 *
 * Règle clé : un As vaut 11 s'il ne fait pas dépasser 21, sinon 1.
 * Une main où un As compte pour 11 est dite "souple" (soft) : elle ne peut
 * pas sauter en tirant une seule carte.
 */
(function (BJ) {
  'use strict';

  /**
   * Valeur à partir d'une somme "dure" (tous les As à 1) et de la présence d'un As.
   * @returns {{total:number, soft:boolean}}
   */
  function valueOf(hardSum, hasAce) {
    if (hasAce && hardSum + 10 <= 21) return { total: hardSum + 10, soft: true };
    return { total: hardSum, soft: false };
  }

  /** Valeur d'une liste de cartes. */
  function evaluate(cards) {
    let hardSum = 0;
    let hasAce = false;
    for (const c of cards) {
      hardSum += c.value;
      if (c.value === 1) hasAce = true;
    }
    const v = valueOf(hardSum, hasAce);
    return {
      hardSum,
      hasAce,
      total: v.total,
      soft: v.soft,
      bust: v.total > 21,
      blackjack: cards.length === 2 && v.total === 21,
    };
  }

  BJ.Hand = { valueOf, evaluate };
})(window.BlackjackDuel = window.BlackjackDuel || {});
