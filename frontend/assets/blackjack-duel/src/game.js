/**
 * game.js — Le moteur de partie : un vrai blackjack de casino face à Victoria, la croupière IA.
 *
 * Déroulé d'une manche (machine à états) :
 *   'betting'  le joueur place sa mise ;
 *   'player'   le joueur joue en premier : carte, rester, doubler ou diviser ;
 *   'dealer'   la croupière retourne sa carte cachée puis tire jusqu'à son seuil ;
 *   'done'     on compare et on paie.
 *
 * Le moteur ne touche jamais au DOM : il prévient l'interface via `onEvent(type, data)`.
 * Paiements : victoire x2, blackjack 3 pour 2, égalité = mise rendue.
 *
 * Doubler : la mise de la main est doublée, le joueur reçoit UNE seule carte puis s'arrête.
 * Diviser : avec deux cartes de même valeur, on sépare la main en deux mains jouées
 *           l'une après l'autre, chacune avec la mise de départ (une seule division par manche).
 *           Deux As divisés ne reçoivent qu'une carte chacun ; un 21 après division n'est pas un blackjack.
 * ⚠️ Jetons 100 % fictifs : aucun argent réel n'intervient.
 */
(function (BJ) {
  'use strict';

  const MIN_BET = 5;
  const GIFT_CHIPS = 100;
  /** Main du tutoriel : toi 10 + 3, la banque 9 (cachée : 8), tu tires un 5 → 18 contre 17. */
  const TUTORIAL_STACK = [10, 9, 3, 8, 5, 4, 2];

  class Game {
    constructor(options = {}) {
      const given = Object.fromEntries(Object.entries(options).filter(([, v]) => v !== undefined));
      this.options = Object.assign({ decks: 6, startingChips: 500, storageKey: 'bjduel' }, given);
      this.emit = this.options.onEvent || (() => {});
      this.shoe = new BJ.Deck.Shoe(this.options.decks);
      this.croupier = new BJ.Croupier();
      this.treasures = this.options.treasures || BJ.TREASURES || []; // paliers du musée
      this.unlocked = new Set();
      this.chips = this.options.startingChips; // chaque partie commence avec 500 jetons
      this.score = { player: 0, dealer: 0, pushes: 0 };
      this.bets = { main: 0 };
      this.state = 'betting';
      this.hands = [];   // mains du joueur : [{ cards, bet, doubled, split }]
      this.active = 0;   // index de la main en cours
      this.dealer = [];
      this.holeRevealed = false;
      this.tutorial = false;
    }

    totalBet() { return this.bets.main; }

    /** Cartes de la main en cours (raccourci pratique pour l'interface et le tutoriel). */
    get player() { return this.hands.length ? this.hands[this.active].cards : []; }

    /** Mise totale posée sur les mains (augmente quand on double ou divise). */
    stake() { return this.hands.reduce((a, h) => a + h.bet, 0); }

    /** Valeur d'une main ; après une division, 21 en deux cartes n'est pas un blackjack. */
    static evalHand(h) {
      const v = BJ.Hand.evaluate(h.cards);
      if (h.split) v.blackjack = false;
      return v;
    }

    /** Peut-on doubler / diviser maintenant ? (deux cartes, et assez de jetons pour remiser) */
    canDouble() {
      const h = this.hands[this.active];
      return this.state === 'player' && !this.tutorial && h.cards.length === 2 && this.chips >= h.bet;
    }
    canSplit() {
      const h = this.hands[this.active];
      return this.state === 'player' && !this.tutorial && this.hands.length === 1 && h.cards.length === 2 &&
        h.cards[0].value === h.cards[1].value && this.chips >= h.bet;
    }

    /* ---------------------------- Mises ---------------------------- */

    /** @param {'main'} zone  @param {number} amount */
    addToBet(zone, amount) {
      if (this.state !== 'betting' && this.state !== 'done') return false;
      this.state = 'betting';
      if (this.totalBet() + amount > this.chips) {
        this.emit('error', { message: 'Pas assez de jetons.' });
        return false;
      }
      this.bets[zone] += amount;
      this.emit('bet', { zone, amount, ...this.snapshot() });
      return true;
    }

    clearBet() {
      if (this.state !== 'betting' && this.state !== 'done') return;
      this.bets = { main: 0 };
      this.emit('bet', { zone: null, amount: 0, ...this.snapshot() });
    }

    /* ---------------------------- Donne ---------------------------- */

    deal(tutorial = false) {
      if (this.state === 'player' || this.state === 'dealer') return;
      if (this.bets.main < MIN_BET) {
        this.emit('error', { message: 'Placez au moins ' + MIN_BET + ' jetons sur la case principale.' });
        return;
      }
      if (this.totalBet() > this.chips) this.clearBet();
      if (this.shoe.needsShuffle()) { this.shoe.reset(); this.emit('shuffle', {}); }

      this.tutorial = tutorial;
      if (tutorial) this.shoe.stack(TUTORIAL_STACK);
      this.standOn = tutorial ? 17 : this.croupier.standOn(this.chips); // difficulté selon les jetons
      this.chips -= this.totalBet();

      // Ordre d'une vraie donne : joueur, banque (visible), joueur, banque (cachée).
      const p1 = this.shoe.draw(); const d1 = this.shoe.draw();
      const p2 = this.shoe.draw(); const d2 = this.shoe.draw();
      this.hands = [{ cards: [p1, p2], bet: this.bets.main, doubled: false, split: false }];
      this.active = 0;
      this.dealer = [d1, d2];
      this.holeRevealed = false;
      this.state = 'player';
      this.emit('deal', this.snapshot());


      const d = BJ.Hand.evaluate(this.dealer);
      const p = BJ.Hand.evaluate(this.player);
      // La croupière vérifie son blackjack si elle montre un As ou un 10.
      if (d.blackjack || p.blackjack) return this.finish();
      this.updateHint();
    }

    /* ---------------------------- Joueur ---------------------------- */

    hit() {
      if (this.state !== 'player') return;
      const h = this.hands[this.active];
      const card = this.shoe.draw();
      h.cards.push(card);
      const v = Game.evalHand(h);
      this.emit('player-card', { card, ...this.snapshot() });
      if (v.bust || v.total === 21) return this.nextHand();
      this.updateHint();
    }

    stand() {
      if (this.state !== 'player') return;
      this.nextHand();
    }

    /** Doubler : on double la mise de la main, une seule carte, puis on s'arrête. */
    double() {
      if (!this.canDouble()) return;
      const h = this.hands[this.active];
      this.chips -= h.bet;
      h.bet *= 2;
      h.doubled = true;
      const card = this.shoe.draw();
      h.cards.push(card);
      this.emit('double', { card, ...this.snapshot() });
      this.nextHand();
    }

    /** Diviser : deux cartes de même valeur deviennent deux mains, jouées l'une après l'autre. */
    split() {
      if (!this.canSplit()) return;
      const [c1, c2] = this.hands[0].cards;
      const bet = this.hands[0].bet;
      this.chips -= bet;
      this.hands = [
        { cards: [c1, this.shoe.draw()], bet, doubled: false, split: true },
        { cards: [c2, this.shoe.draw()], bet, doubled: false, split: true },
      ];
      this.active = 0;
      this.emit('split', this.snapshot());
      // Deux As divisés : une seule carte chacun, on passe directement à la banque.
      if (c1.value === 1) { this.active = 1; return this.nextHand(); }
      if (Game.evalHand(this.hands[0]).total === 21) return this.nextHand();
      this.updateHint();
    }

    /** Main terminée : on passe à la main suivante, ou c'est au tour de la banque. */
    nextHand() {
      if (this.active < this.hands.length - 1) {
        this.active++;
        this.emit('next-hand', this.snapshot());
        if (Game.evalHand(this.hands[this.active]).total === 21) return this.nextHand();
        return this.updateHint();
      }
      this.hint = null;
      // Toutes les mains ont sauté : la banque n'a pas besoin de jouer.
      if (this.hands.every((h) => Game.evalHand(h).bust)) return this.finish();
      this.state = 'dealer';
      this.emit('dealer-turn', this.snapshot());
    }

    /** Conseil de l'IA : probabilités calculées sur les cartes qui restent. */
    updateHint() {
      const counts = this.shoe.unknownComposition([this.dealer[1]]);
      this.hint = BJ.Proba.analyze(this.player, this.dealer[0], counts, this.standOn,
        { double: this.canDouble(), split: this.canSplit() });
      this.emit('turn', { hint: this.hint, ...this.snapshot() });
    }

    /* ---------------------------- Croupière ---------------------------- */

    /**
     * La croupière joue UNE action (l'interface l'appelle avec un délai pour qu'on suive) :
     * d'abord retourner sa carte cachée, puis tirer jusqu'à son seuil.
     */
    dealerStep() {
      if (this.state !== 'dealer') return;
      if (!this.holeRevealed) {
        this.holeRevealed = true;
        this.emit('reveal', { card: this.dealer[1], ...this.snapshot() });
      } else {
        const card = this.shoe.draw();
        this.dealer.push(card);
        this.emit('dealer-card', { card, ...this.snapshot() });
      }
      const d = BJ.Hand.evaluate(this.dealer);
      if (d.total >= this.standOn) this.finish();
    }

    /* ---------------------------- Fin de manche ---------------------------- */

    finish() {
      this.hint = null;
      this.holeRevealed = true;
      const outcome = this.computeOutcome();
      outcome.net = outcome.returned - outcome.staked;
      this.chips += outcome.returned;
      if (outcome.result === 'win') this.score.player++;
      else if (outcome.result === 'lose') this.score.dealer++;
      else this.score.pushes++;

      this.state = 'done';
      this.emit('result', { outcome, ...this.snapshot() });

      if (this.chips < MIN_BET) {
        this.chips += GIFT_CHIPS;
        this.emit('gift', { amount: GIFT_CHIPS, ...this.snapshot() });
      }
      this.checkTreasures();
      // On garde la même mise pour la manche suivante si on peut se la permettre.
      if (this.totalBet() > this.chips) this.bets = { main: Math.floor(this.chips / MIN_BET) * MIN_BET };
      this.tutorial = false;
    }

    /**
     * Résultat de la manche : chaque main est comparée à la banque.
     * Le résultat global (gagné / perdu / égalité) dépend de ce que le joueur récupère au total.
     */
    computeOutcome() {
      const d = BJ.Hand.evaluate(this.dealer);
      const hands = this.hands.map((h) => {
        const r = Game.handOutcome(Game.evalHand(h), d);
        return Object.assign(r, { bet: h.bet, doubled: h.doubled, returned: Math.floor(h.bet * r.payout) });
      });
      const staked = this.stake();
      const returned = hands.reduce((a, h) => a + h.returned, 0);
      const result = returned > staked ? 'win' : returned < staked ? 'lose' : 'push';
      const type = hands.length === 1 ? hands[0].type : 'split';
      return { result, type, hands, staked, returned, player: hands[0].player, dealer: d.total, doubled: hands[0].doubled };
    }

    /** Une main contre la banque → { result, type, payout, player, dealer }. */
    static handOutcome(p, d) {
      const o = (result, type, payout) => ({ result, type, payout, player: p.total, dealer: d.total });
      if (p.blackjack && d.blackjack) return o('push', 'push', 1);
      if (p.blackjack) return o('win', 'blackjack', 2.5);
      if (d.blackjack) return o('lose', 'dealer-blackjack', 0);
      if (p.bust) return o('lose', 'bust', 0);
      if (d.bust) return o('win', 'dealer-bust', 2);
      if (p.total > d.total) return o('win', 'win', 2);
      if (p.total < d.total) return o('lose', 'lose', 0);
      return o('push', 'push', 1);
    }

    snapshot() {
      return {
        state: this.state,
        chips: this.chips,
        bets: Object.assign({}, this.bets),
        player: this.player.slice(),
        hands: this.hands.map((h) => ({ cards: h.cards.slice(), bet: h.bet, doubled: h.doubled, value: Game.evalHand(h) })),
        active: this.active,
        stake: this.stake(),
        canDouble: this.state === 'player' && this.canDouble(),
        canSplit: this.state === 'player' && this.canSplit(),
        dealer: this.dealer.slice(),
        holeRevealed: this.holeRevealed,
        playerHand: this.hands.length ? Game.evalHand(this.hands[this.active]) : BJ.Hand.evaluate([]),
        dealerHand: BJ.Hand.evaluate(this.holeRevealed ? this.dealer : this.dealer.slice(0, 1)),
        score: Object.assign({}, this.score),
        level: this.croupier.level(this.chips),
        standOn: this.state === 'betting' || this.state === 'done' ? this.croupier.standOn(this.chips) : this.standOn,
        treasures: this.treasures.map((t) => Object.assign({ unlocked: this.unlocked.has(t.id) }, t)),
        tutorial: this.tutorial,
        cardsLeft: this.shoe.cards.length,
      };
    }

    /** Paliers du musée : chaque palier atteint sauve un souvenir (il reste acquis, même si on perd ensuite). */
    checkTreasures() {
      for (const t of this.treasures) {
        if (this.chips >= t.at && !this.unlocked.has(t.id)) {
          this.unlocked.add(t.id);
          this.emit('treasure', { treasure: t, ...this.snapshot() });
        }
      }
    }

    /** Valeur d'un souvenir débloqué ? (sert aussi à débloquer les gros jetons) */
    hasTreasure(id) { return this.unlocked.has(id); }

    gift(amount) {
      this.chips += amount;
      this.emit('bet', { zone: null, amount: 0, ...this.snapshot() });
    }
  }

  BJ.Game = Game;
  BJ.MIN_BET = MIN_BET;
})(window.BlackjackDuel = window.BlackjackDuel || {});
