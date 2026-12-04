/**
 * croupier.js — Victoria, la croupière IA.
 *
 * Deux rôles :
 *  1. PARLER COMME UNE VRAIE CROUPIÈRE : elle annonce les cartes, les totaux,
 *     demande « Carte ? », annonce « Blackjack », « Vous sautez », « La banque gagne »...
 *  2. RÉGLER LA DIFFICULTÉ selon les jetons du joueur (voir DIFFICULTY) :
 *     au début, elle s'arrête très tôt (à 12) et le joueur est très avantagé ;
 *     plus il s'enrichit, plus elle tire loin ; à partir de 5 000 jetons,
 *     ce sont les vraies règles du casino (elle s'arrête à 17) et la banque reprend l'avantage.
 *     Gain moyen du joueur par manche, mesuré par simulation (en % de la mise) :
 *     arrêt à 12 → +23 %, 13 → +16 %, 14 → +10 %, 16 → +1,5 %, 17 → -1,7 %.
 */
(function (BJ) {
  'use strict';

  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  /** « un Roi », « une Dame », « un As », « un 7 » : nom d'une carte comme à la table. */
  function said(card) {
    const r = card.rank;
    if (r.name === 'Dame') return 'une Dame';
    if (r.value === 1 || r.label === 'V' || r.label === 'R') return 'un ' + r.name;
    return 'un ' + r.label;
  }

  /** « 17 » ou « 7 ou 17 » pour une main souple. */
  function totalSaid(hand) {
    return hand.soft && hand.total !== 21 ? (hand.total - 10) + ' ou ' + hand.total : String(hand.total);
  }

  /** [à partir de N jetons, la banque s'arrête à] : la table durcit au fil des paliers. */
  const DIFFICULTY = [[0, 12], [1000, 13], [2000, 14], [3500, 16], [5000, 17]];

  class Croupier {
    constructor() {
      this.name = 'Victoria';
    }

    /** Niveau de 1 (très favorable au joueur) à 5 (vraies règles du casino). */
    level(chips) {
      let level = 1;
      DIFFICULTY.forEach(([from], i) => { if (chips >= from) level = i + 1; });
      return level;
    }

    /** Total à partir duquel elle s'arrête : 12 au début, 17 (règle casino) dès 5 000 jetons. */
    standOn(chips) {
      return DIFFICULTY[this.level(chips) - 1][1];
    }

    /* ---------------- Les annonces ---------------- */

    bets() { return pick(['Faites vos jeux.', 'Faites vos jeux, s’il vous plaît.']); }
    noMoreBets() { return 'Les jeux sont faits, rien ne va plus.'; }

    dealt(playerHand, dealerUp) {
      return 'Vous avez ' + totalSaid(playerHand) + '. La banque montre ' + said(dealerUp) + '.';
    }
    ask(playerHand) { return 'Vous avez ' + totalSaid(playerHand) + '. Carte ?'; }
    playerCard(card, hand) {
      if (hand.bust) return said(card) + ', ' + hand.total + '. Vous sautez.';
      if (hand.total === 21) return said(card) + ', 21 !';
      return said(card) + ', ' + totalSaid(hand) + '. Carte ?';
    }
    stand(hand) { return 'Vous restez à ' + hand.total + '.'; }
    reveal(card, hand) { return 'La banque retourne ' + said(card) + ' : ' + totalSaid(hand) + '.'; }
    dealerCard(card, hand) {
      if (hand.bust) return 'Carte pour la banque : ' + said(card) + ', ' + hand.total + '. La banque saute !';
      return 'Carte pour la banque : ' + said(card) + ', ' + hand.total + '.';
    }
    dealerStands(hand) { return 'La banque reste à ' + hand.total + '.'; }

    double(card, hand) {
      const end = hand.bust ? ' Vous sautez.' : '';
      return 'Vous doublez. Une seule carte : ' + said(card) + ', ' + hand.total + '.' + end;
    }
    split(hands) {
      const h = hands[0];
      return 'Vous divisez. Première main : ' + said(h.cards[1]) + ', ' + totalSaid(h.value) + '.';
    }
    nextHand(index, hand) {
      return (index === 1 ? 'Deuxième main' : 'Main ' + (index + 1)) + ' : ' + totalSaid(hand) + '. Carte ?';
    }

    result(outcome) {
      if (outcome.type === 'split') {
        const word = { win: 'gagnée', lose: 'perdue', push: 'égalité' };
        return outcome.hands.map((h, i) => (i === 0 ? 'Première main ' : 'deuxième main ') + word[h.result]).join(', ') +
          '. La banque a ' + (outcome.dealer > 21 ? 'sauté' : outcome.dealer) + '.';
      }
      switch (outcome.type) {
        case 'blackjack': return 'Blackjack ! Payé 3 pour 2.';
        case 'dealer-blackjack': return 'Blackjack de la banque.';
        case 'bust': return 'Vous sautez. La banque gagne.';
        case 'dealer-bust': return 'La banque saute. Vous gagnez !';
        case 'win': return 'Vous gagnez, ' + outcome.player + ' contre ' + outcome.dealer + '.';
        case 'lose': return 'La banque gagne, ' + outcome.dealer + ' contre ' + outcome.player + '.';
        default: return 'Égalité à ' + outcome.player + ', la mise vous est rendue.';
      }
    }
  }

  BJ.Croupier = Croupier;
  BJ.Croupier.said = said;
})(window.BlackjackDuel = window.BlackjackDuel || {});
