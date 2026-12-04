/**
 * proba.js — Le moteur de probabilités de l'IA.
 *
 * Toutes les probabilités partent de la composition RÉELLE des cartes inconnues du joueur
 * (les cartes déjà sorties sont retirées, la carte cachée de la croupière reste "inconnue").
 * On la transforme en p[1..10] : p[v] = probabilité que la prochaine carte vaille v.
 *
 * Approximation assumée : pendant un calcul, la composition ne change pas entre deux tirages
 * (des centaines de cartes dans le sabot : l'écart est minime) ; les calculs sont instantanés.
 */
(function (BJ) {
  'use strict';

  const OUTCOMES = [17, 18, 19, 20, 21, 'bust'];

  /** Effectifs counts[1..10] → probabilités p[1..10]. */
  function toProbabilities(counts) {
    const n = counts.reduce((a, b) => a + b, 0);
    return counts.map((c) => (n > 0 ? c / n : 0));
  }

  /** Probabilité de dépasser 21 en tirant UNE carte. */
  function bustProbability(hardSum, hasAce, p) {
    let bust = 0;
    for (let v = 1; v <= 10; v++) {
      if (BJ.Hand.valueOf(hardSum + v, hasAce || v === 1).total > 21) bust += p[v];
    }
    return bust;
  }

  /**
   * Distribution du score final de la croupière.
   * @param {number} upValue  Valeur de sa carte visible (1 = As).
   * @param {number[]} p      Probabilités de la prochaine carte.
   * @param {number} standOn  Elle s'arrête dès ce total (17 en casino).
   * @returns {Object} { 17: .., 18: .., ..., bust: .. } (+ totaux inférieurs si standOn < 17)
   */
  function dealerDistribution(upValue, p, standOn = 17) {
    const memo = new Map();
    function step(hardSum, hasAce, isHoleCard) {
      const { total } = BJ.Hand.valueOf(hardSum, hasAce);
      if (total > 21) return { bust: 1 };
      if (total >= standOn && !isHoleCard) return { [total]: 1 };
      const key = hardSum + '|' + hasAce + '|' + isHoleCard;
      if (memo.has(key)) return memo.get(key);

      // Carte cachée : la croupière a déjà vérifié qu'elle n'a pas de blackjack (As ou 10 visible).
      let probs = p;
      if (isHoleCard && (upValue === 1 || upValue === 10)) {
        const excluded = upValue === 1 ? 10 : 1;
        const rest = 1 - p[excluded];
        probs = p.map((x, v) => (v === excluded || rest === 0 ? 0 : x / rest));
      }
      const result = {};
      for (let v = 1; v <= 10; v++) {
        if (!probs[v]) continue;
        const sub = step(hardSum + v, hasAce || v === 1, false);
        for (const k in sub) result[k] = (result[k] || 0) + probs[v] * sub[k];
      }
      memo.set(key, result);
      return result;
    }
    const dist = step(upValue, upValue === 1, true);
    for (const o of OUTCOMES) dist[o] = dist[o] || 0;
    return dist;
  }

  /** Espérance si le joueur reste à `total` (+1 gagné, -1 perdu, 0 égalité). */
  function evStand(total, dist) {
    if (total > 21) return -1;
    let ev = dist.bust;
    for (const k in dist) {
      if (k === 'bust') continue;
      const t = Number(k);
      if (t < total) ev += dist[k];
      else if (t > total) ev -= dist[k];
    }
    return ev;
  }

  /** Espérance si le joueur tire, puis continue de jouer au mieux (récursif, mémoïsé). */
  function evHit(hardSum, hasAce, p, dist, memo = new Map()) {
    const key = hardSum + '|' + hasAce;
    if (memo.has(key)) return memo.get(key);
    let ev = 0;
    for (let v = 1; v <= 10; v++) {
      if (!p[v]) continue;
      const s = hardSum + v;
      const a = hasAce || v === 1;
      const { total } = BJ.Hand.valueOf(s, a);
      if (total > 21) ev -= p[v];
      else ev += p[v] * Math.max(evStand(total, dist), total === 21 ? -Infinity : evHit(s, a, p, dist, memo));
    }
    memo.set(key, ev);
    return ev;
  }

  /** Espérance si le joueur DOUBLE : une seule carte, mise x2 (donc espérance x2). */
  function evDouble(hardSum, hasAce, p, dist) {
    let ev = 0;
    for (let v = 1; v <= 10; v++) {
      if (!p[v]) continue;
      ev += p[v] * evStand(BJ.Hand.valueOf(hardSum + v, hasAce || v === 1).total, dist);
    }
    return 2 * ev;
  }

  /**
   * Espérance si le joueur DIVISE : deux mains qui partent chacune d'une carte.
   * Chaque main reçoit une carte puis est jouée au mieux (rester, tirer ou doubler).
   * Deux As divisés ne reçoivent qu'une carte. Approximation : pas de seconde division.
   */
  function evSplit(cardValue, p, dist) {
    const memo = new Map();
    let one = 0;
    for (let v = 1; v <= 10; v++) {
      if (!p[v]) continue;
      const hs = cardValue + v;
      const ace = cardValue === 1 || v === 1;
      const { total } = BJ.Hand.valueOf(hs, ace);
      const best = cardValue === 1 ? evStand(total, dist)
        : Math.max(evStand(total, dist), evHit(hs, ace, p, dist, memo), evDouble(hs, ace, p, dist));
      one += p[v] * best;
    }
    return 2 * one;
  }

  /** Libellés des actions pour l'interface. */
  const ACTION_LABELS = { hit: 'Tirer', stand: 'Rester', double: 'Doubler', split: 'Diviser' };

  /**
   * Analyse complète d'une décision du joueur (pour les conseils de la croupière).
   * @param {Array} playerCards  Cartes du joueur.
   * @param {Object} dealerUp    Carte visible de la croupière.
   * @param {number[]} counts    Cartes inconnues (sabot + carte cachée de la croupière).
   * @param {number} standOn     Seuil d'arrêt de la croupière.
   * @param {{double:boolean, split:boolean}} allowed  Actions possibles en plus de carte / rester.
   */
  function analyze(playerCards, dealerUp, counts, standOn = 17, allowed = {}) {
    const hand = BJ.Hand.evaluate(playerCards);
    const p = toProbabilities(counts);
    const dist = dealerDistribution(dealerUp.value, p, standOn);
    const ev = {
      stand: evStand(hand.total, dist),
      hit: evHit(hand.hardSum, hand.hasAce, p, dist),
    };
    if (allowed.double) ev.double = evDouble(hand.hardSum, hand.hasAce, p, dist);
    if (allowed.split) ev.split = evSplit(playerCards[0].value, p, dist);
    // Meilleure action = la plus grande espérance de gain.
    const action = Object.keys(ev).reduce((best, k) => (ev[k] > ev[best] ? k : best), 'stand');
    let winIfStand = dist.bust;
    for (const k in dist) if (k !== 'bust' && Number(k) < hand.total) winIfStand += dist[k];
    return {
      total: hand.total,
      soft: hand.soft,
      bustIfHit: bustProbability(hand.hardSum, hand.hasAce, p),
      dealerBust: dist.bust,
      winIfStand,
      evStand: ev.stand,
      evHit: ev.hit,
      ev,
      action,
      label: ACTION_LABELS[action],
    };
  }

  BJ.Proba = { toProbabilities, bustProbability, dealerDistribution, evStand, evHit, evDouble, evSplit, analyze };
})(window.BlackjackDuel = window.BlackjackDuel || {});
