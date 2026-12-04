/**
 * ui.js — L'interface : salon, table, jetons à glisser, accueil, tutoriel, accessibilité.
 *
 * Intégration dans n'importe quelle page :
 *    <div id="blackjack"></div>
 *    <script> BlackjackDuel.mount('#blackjack'); </script>
 *
 * Accessibilité (thème du défi) :
 *  - tout est fait de vrais boutons : on peut aussi jouer avec Tab et Entrée ;
 *  - le glisser-déposer est un plus, jamais une obligation (un clic suffit) ;
 *  - zone "aria-live" : chaque annonce de la croupière est lue aux lecteurs d'écran ;
 *  - cartes nommées en entier, couleur jamais seule porteuse d'information ;
 *  - animations coupées si "réduire les animations" est activé dans le système.
 */
(function (BJ) {
  'use strict';

  const CHIPS = [5, 10, 25, 100, 500, 1000];   // 500 et 1 000 se débloquent avec les souvenirs du musée
  const fmt = (n) => Number(n).toLocaleString('fr-FR');
  const ZONES = { main: 'Mise' };
  const AVATARS = ['🃏', '🎲', '🎰', '♠️', '🍀', '🎩'];
  const FELTS = ['#0e4d3a', '#7a2030', '#1b3a66', '#857a66', '#2e2e36'];
  const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  /* Mini-carte pour les explications : mini('R', '♠') ; rouge si cœur ou carreau. */
  const mini = (label, suit) =>
    `<span class="bjc-mini${suit === '♥' || suit === '♦' ? ' bjc-mini--red' : ''}" aria-hidden="true">${label}<small>${suit}</small></span>`;

  /** Les bases du blackjack, en cinq pages très courtes (page d'accueil). */
  const INTRO_SLIDES = [
    {
      title: 'Votre mission',
      html: `<p class="bjc-intro-goal">Bienvenue dans la <b>Salle du Hasard</b> du Musée des réussites de l’Humanité.</p>
        <p>De retour de 2046, vos souvenirs du futur s’effacent. Battez Victoria au blackjack pour <b>sauver vos souvenirs</b> :</p>
        <ul class="bjc-tiers">
          ${(BJ.TREASURES || []).map((t) => `<li><span>${t.icon}</span><b>${fmt(t.at)}</b></li>`).join('')}
        </ul>
        <p class="bjc-intro-note">Vous commencez avec 500 jetons. Au début, la table vous aide ; à 5 000, ce sont les vraies règles du casino.</p>`,
    },
    {
      title: 'Le but',
      html: `<p class="bjc-intro-goal">Faites un total <b>plus proche de 21</b> que la banque, <b>sans dépasser 21</b>.</p>
        <div class="bjc-example">
          <div><span class="bjc-ex-label">Vous</span>${mini('10', '♠')}${mini('9', '♥')}<b>19</b></div>
          <div><span class="bjc-ex-label">Banque</span>${mini('R', '♦')}${mini('7', '♣')}<b>17</b></div>
        </div>
        <p class="bjc-intro-note">19 contre 17 : vous gagnez. Au-dessus de 21, vous <b>sautez</b> et perdez tout de suite.</p>`,
    },
    {
      title: 'La valeur des cartes',
      html: `<ul class="bjc-values">
          <li>${mini('2', '♣')}<span>à</span>${mini('10', '♥')}<p>leur chiffre</p></li>
          <li>${mini('V', '♠')}${mini('D', '♥')}${mini('R', '♣')}<p>valent <b>10</b></p></li>
          <li>${mini('A', '♦')}<p>vaut <b>1 ou 11</b>, au mieux pour vous</p></li>
        </ul>
        <p class="bjc-intro-note">Exemple : ${mini('A', '♠')} + ${mini('6', '♥')} = 7 ou 17.</p>`,
    },
    {
      title: 'Une manche',
      html: `<ol class="bjc-steps">
          <li><b>Misez</b> : glissez un jeton sur la case « Mise ».</li>
          <li>Appuyez sur <b>Jouer</b> : vous recevez <b>2 cartes</b>. La banque en montre une, l’autre est cachée.</li>
          <li><b>Vous jouez en premier</b> : vous tirez des cartes ou vous restez.</li>
          <li><b>La banque joue en dernier</b> : elle retourne sa carte cachée et tire jusqu’à 17 au plus.</li>
          <li>Le plus proche de 21 gagne.</li>
        </ol>`,
    },
    {
      title: 'Vos 4 choix',
      html: `<ul class="bjc-choices">
          <li><span class="bjc-choice bjc-choice--hit">＋</span><p><b>Tirer</b> : une carte de plus.</p></li>
          <li><span class="bjc-choice bjc-choice--stand">✋</span><p><b>Rester</b> : vous gardez votre total.</p></li>
          <li><span class="bjc-choice bjc-choice--double">×2</span><p><b>Doubler</b> : avec vos 2 premières cartes, la mise double et vous recevez <b>une seule</b> carte. Bien avec 9, 10 ou 11.</p></li>
          <li><span class="bjc-choice bjc-choice--split">⇆</span><p><b>Diviser</b> : avec 2 cartes pareilles ${mini('8', '♠')}${mini('8', '♥')} vous jouez <b>deux mains</b>, chacune avec la même mise.</p></li>
        </ul>`,
    },
    {
      title: 'Les gains',
      html: `<ul class="bjc-pay">
          <li><b>Gagné</b><span>votre mise × 2</span></li>
          <li><b>Blackjack</b> ${mini('A', '♠')}${mini('R', '♥')}<span>As + 10 en 2 cartes : paie 3 pour 2</span></li>
          <li><b>Égalité</b><span>mise rendue</span></li>
          <li><b>Perdu ou sauté</b><span>mise perdue</span></li>
        </ul>
        <p class="bjc-intro-note">💡 Victoria calcule vos chances et vous conseille. Jetons fictifs, aucun argent réel.</p>
        <p class="bjc-intro-help">Le jeu d’argent pose problème à vous ou à un proche ?
          <a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener">Joueurs Info Service</a> : 09 74 75 13 13 (appel non surtaxé).</p>`,
    },
  ];

  /* ------------------------------------------------------------------ */
  /* Piles de jetons de la banque (SVG)                                  */
  /* ------------------------------------------------------------------ */

  /** Couleurs des jetons : [face, ombre, liseré]. */
  const CHIP_COLORS = {
    5: ['#c0142f', '#6d0816', '#f4efe4'],
    10: ['#1d55b3', '#0e2a5a', '#f4efe4'],
    25: ['#178043', '#0a3f20', '#f4efe4'],
    50: ['#e07b16', '#7a3d05', '#fff6e0'],
    100: ['#1b1b1f', '#000000', '#f4efe4'],
  };
  /** Piles devant Victoria : [valeur du jeton, nombre de jetons]. */
  const BANK_PILES = [[100, 9], [100, 6], [50, 11], [50, 7], [25, 12], [25, 8], [10, 10], [10, 13], [5, 9], [5, 12]];

  /**
   * Dessine une pile de jetons vue de face, légèrement de dessus.
   * Chaque jeton : une tranche (avec les « inserts » blancs sur le bord), et le jeton du haut
   * montre sa face (anneau de marques, cercle central). Les jetons sont un peu décalés,
   * comme une vraie pile posée à la main.
   */
  function chipPile(value, count, seed) {
    const [face, dark, edge] = CHIP_COLORS[value];
    const W = 40, RX = 19, RY = 6.5, T = 4.2;          // largeur, rayons de l'ellipse, épaisseur d'un jeton
    const H = Math.ceil(count * T + RY * 2 + 2);
    const id = 'bjc-pile-' + seed;
    let wobble = seed * 7.3;
    const jitter = () => { wobble = (wobble * 9301 + 49297) % 233280; return (wobble / 233280 - 0.5) * 1.6; };
    let chips = '';
    let cx = W / 2;
    for (let i = 0; i < count; i++) {
      cx = W / 2 + jitter();
      const y = H - RY - 1 - i * T;                   // centre du dessous de ce jeton
      const top = y - T;
      // Tranche : rectangle + demi-ellipse du bas, couleur du jeton, ombré comme un cylindre
      chips += `<path d="M${cx - RX} ${top} v${T} a${RX} ${RY} 0 0 0 ${RX * 2} 0 v${-T} z" fill="${face}"/>`;
      // Inserts blancs sur le bord (décalés d'un jeton à l'autre)
      const shift = (i % 2) * 5;
      for (const dx of [-15, -5, 5, 15]) {
        const x = cx + dx + shift - 2.5;
        if (x < cx - RX + 1 || x + 4 > cx + RX - 1) continue;
        chips += `<rect x="${x.toFixed(1)}" y="${(top + 0.8 + RY * Math.sqrt(1 - Math.pow((x + 2 - cx) / RX, 2))).toFixed(1)}" width="4" height="${T - 1.6}" fill="${edge}" opacity=".9"/>`; // y = bord avant de l'ellipse à cette position
      }
      chips += `<path d="M${cx - RX} ${top} v${T} a${RX} ${RY} 0 0 0 ${RX * 2} 0 v${-T} z" fill="url(#${id}-shade)"/>`;
      chips += `<path d="M${cx - RX} ${y} a${RX} ${RY} 0 0 0 ${RX * 2} 0" fill="none" stroke="${dark}" stroke-width=".8" opacity=".8"/>`;
    }
    // Face du jeton du haut
    const ty = H - RY - 1 - count * T;
    chips += `<ellipse cx="${cx}" cy="${ty}" rx="${RX}" ry="${RY}" fill="${face}"/>
      <ellipse cx="${cx}" cy="${ty}" rx="${RX - 1.5}" ry="${RY - 0.6}" fill="none" stroke="${edge}" stroke-width="2.2" stroke-dasharray="4.5 4"/>
      <ellipse cx="${cx}" cy="${ty}" rx="${RX * 0.58}" ry="${RY * 0.58}" fill="${dark}" stroke="${edge}" stroke-width=".7" opacity=".9"/>
      <ellipse cx="${cx - 4}" cy="${ty - 1.6}" rx="${RX * 0.5}" ry="${RY * 0.3}" fill="#fff" opacity=".18"/>`;
    return `<svg class="bjc-pile" viewBox="0 0 ${W} ${H}" style="--h:${H}" aria-hidden="true">
      <defs><linearGradient id="${id}-shade" x1="0" x2="1">
        <stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".3" stop-color="#000" stop-opacity="0"/>
        <stop offset=".45" stop-color="#fff" stop-opacity=".22"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient></defs>
      <ellipse cx="${W / 2}" cy="${H - RY}" rx="${RX + 1}" ry="${RY}" fill="#000" opacity=".45"/>
      ${chips}</svg>`;
  }

  const DEALER_DELAY = 1100; // ms entre deux actions de la croupière
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const pct = (x) => Math.round(x * 100) + ' %';
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ------------------------------------------------------------------ */
  /* Gabarit HTML                                                        */
  /* ------------------------------------------------------------------ */

  function template(o) {
    const chip = (v) =>
      `<button type="button" class="bjc-chip bjc-chip--${v}" data-chip="${v}"
         aria-label="Jeton de ${v} : cliquer ou glisser sur la case de mise"><span>${v}</span></button>`;
    const tool = (act, icon, label, extra = '') =>
      `<button type="button" class="bjc-icon" data-act="${act}" aria-label="${label}" title="${label}" ${extra}>${icon}</button>`;
    const spot = (zone, label) =>
      `<button type="button" class="bjc-spot bjc-spot--main" data-zone="${zone}" aria-label="Case de mise">
         <span class="bjc-spot-label">${label}</span>
         <span class="bjc-stack" data-stack="${zone}" aria-hidden="true"></span>
       </button>`;
    // Piles de jetons de la banque devant Victoria : [valeur du jeton, hauteur de la pile]
    const bank = BANK_PILES.map(([v, n], i) => chipPile(v, n, i)).join('');

    return `
    <section class="bjc" aria-labelledby="bjc-title">
      <div class="bjc-scene" data-ref="scene">
        <!-- ===== Décor (purement visuel) ===== -->
        <div class="bjc-wall" aria-hidden="true"></div>
        <div class="bjc-curtain bjc-curtain--l" aria-hidden="true"></div>
        <div class="bjc-curtain bjc-curtain--r" aria-hidden="true"></div>
        <!-- Fond lumineux derrière Victoria : rayons, projecteurs, arche à ampoules, enseignes néon -->
        <div class="bjc-rays" aria-hidden="true"></div>
        <div class="bjc-spot-beam bjc-spot-beam--l" aria-hidden="true"></div>
        <div class="bjc-spot-beam bjc-spot-beam--r" aria-hidden="true"></div>
        <div class="bjc-marquee" aria-hidden="true"><span class="bjc-marquee-glow"></span></div>
        <div class="bjc-neon bjc-neon--21" aria-hidden="true">21</div>
        <div class="bjc-neon bjc-neon--suits" aria-hidden="true">♠ ♥</div>
        <div class="bjc-chandelier" aria-hidden="true"></div>
        <div class="bjc-pillar bjc-pillar--l" aria-hidden="true"></div>
        <div class="bjc-pillar bjc-pillar--r" aria-hidden="true"></div>
        <div class="bjc-bokeh" aria-hidden="true"></div>

        <header class="bjc-top">
          <h2 id="bjc-title" class="bjc-title">${esc(o.title)}</h2>
          <div class="bjc-tools" role="group" aria-label="Options">
            ${tool('hints', '💡', 'Conseils de la croupière', 'aria-pressed="true"')}
            ${tool('sound', '🔊', 'Sons', 'aria-pressed="true"')}
            ${tool('music', '🎵', 'Musique de fond', 'aria-pressed="true"')}
            ${tool('intro', '📖', 'Règles et main guidée')}
            ${tool('felt', '🎲', 'Tapis aléatoire')}
          </div>
          <p class="bjc-score" data-ref="score-box"><span>Score</span><strong data-ref="score">0 – 0</strong></p>
        </header>

        <!-- ===== La croupière ===== -->
        <div class="bjc-dealer" data-ref="dealer" data-mood="idle">
          <p class="bjc-speech" data-ref="speech">Bienvenue au salon.</p>
          <button type="button" class="bjc-dealer-btn" data-act="dealer" aria-label="Victoria, la croupière">
            ${BJ.dealerSVG()}
          </button>
        </div>

        <!-- ===== La table ===== -->
        <div class="bjc-table" data-ref="table" aria-hidden="true">
          <div class="bjc-felt">
            <div class="bjc-bank">${bank}</div>
            <div class="bjc-shoe"><span></span></div>
            <div class="bjc-discard"></div>
            <svg class="bjc-band" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMin meet">
              <path d="M120 40 Q500 230 880 40" fill="none" stroke="#5a1424" stroke-width="56"/>
              <path d="M120 10 Q500 200 880 10" fill="none" stroke="#e8c46a" stroke-width="2.5"/>
              <path d="M120 70 Q500 260 880 70" fill="none" stroke="#e8c46a" stroke-width="2.5"/>
              <path id="bjc-band-text" d="M120 50 Q500 240 880 50" fill="none"/>
              <text class="bjc-band-text"><textPath href="#bjc-band-text" startOffset="50%" text-anchor="middle">♠  LE BLACKJACK PAIE 3 POUR 2  ♦</textPath></text>
            </svg>
          </div>
        </div>

        <!-- Cartes -->
        <div class="bjc-hand-area bjc-hand-area--dealer">
          <div class="bjc-cards" data-ref="dealer-cards" role="list" aria-label="Cartes de la banque"></div>
          <p class="bjc-pill" data-ref="dealer-total" hidden></p>
        </div>
        <div class="bjc-hand-area bjc-hand-area--player">
          <p class="bjc-pill" data-ref="player-pill" hidden>
            <button type="button" class="bjc-avatar" data-act="avatar" data-ref="avatar" aria-label="Changer d'avatar">${AVATARS[0]}</button>
            <span data-ref="player-total"></span>
          </p>
          <div class="bjc-cards" data-ref="player-cards" role="list" aria-label="Vos cartes"></div>
          <p class="bjc-cardinfo" data-ref="cardinfo" hidden></p>
        </div>

        <!-- Cases de mise (cibles du glisser-déposer) -->
        <div class="bjc-spots">
          ${spot('main', 'Mise')}
        </div>


        <!-- Résultat et gain -->
        <p class="bjc-result" data-ref="result" role="status"></p>
        <div class="bjc-win" data-ref="win" aria-hidden="true" hidden>
          <span class="bjc-win-label" data-ref="win-label">Gagné</span>
          <strong class="bjc-win-amount" data-ref="win-amount">0</strong>
        </div>

        <!-- Colonne de gauche : main guidée, puis conseil de Victoria (IA) en dessous -->
        <div class="bjc-side">
        <div class="bjc-tuto" data-ref="tuto" tabindex="-1" role="region" aria-label="Main guidée" hidden>
          <p data-ref="tuto-text"></p>
          <div class="bjc-tuto-actions">
            <button type="button" class="bjc-btn bjc-btn--gold" data-act="tuto-next" data-ref="tuto-next"></button>
            <button type="button" class="bjc-link" data-act="tuto-skip">Passer</button>
          </div>
        </div>
          <div class="bjc-hint" data-ref="hints" hidden></div>
        </div>

        <!-- Commandes -->
        <div class="bjc-controls">
          <div class="bjc-betting" data-ref="betting" role="group" aria-label="Jetons">
            <div class="bjc-chips">${CHIPS.map(chip).join('')}</div>
            <div class="bjc-row bjc-row--bet">
              <button type="button" class="bjc-btn bjc-btn--clear" data-act="clear" aria-label="Effacer la mise">✕<span class="bjc-btn-text"> Effacer</span></button>
              <button type="button" class="bjc-btn bjc-btn--gold bjc-btn--deal" data-act="deal" aria-label="Jouer : distribuer les cartes">▶<span class="bjc-btn-text"> Jouer</span></button>
            </div>
          </div>
          <div class="bjc-actions" data-ref="actions" role="group" aria-label="Votre décision" hidden>
            <button type="button" class="bjc-round bjc-round--hit" data-act="hit" aria-label="Tirer une carte"><span aria-hidden="true">＋</span>Tirer</button>
            <button type="button" class="bjc-round bjc-round--stand" data-act="stand" aria-label="Rester"><span aria-hidden="true">✋</span>Rester</button>
            <button type="button" class="bjc-round bjc-round--double" data-act="double" data-ref="double" aria-label="Doubler : mise doublée, une seule carte" hidden><span aria-hidden="true">×2</span>Doubler</button>
            <button type="button" class="bjc-round bjc-round--split" data-act="split" data-ref="split" aria-label="Diviser : deux mains" hidden><span aria-hidden="true">⇆</span>Diviser</button>
          </div>
        </div>

        <footer class="bjc-hud">
          <p><span>Solde</span><strong data-ref="chips">0</strong></p>
          <p><span>Mise</span><strong data-ref="bet">0</strong></p>
          <button type="button" class="bjc-museum" data-act="collection" data-ref="museum" aria-label="Vitrine des souvenirs du musée"></button>
        </footer>

        <!-- Vitrine des souvenirs (collection) -->
        <div class="bjc-modal bjc-collection" data-ref="collection" role="dialog" aria-modal="true" aria-labelledby="bjc-col-title" hidden>
          <h3 id="bjc-col-title">Souvenirs sauvés</h3>
          <p class="bjc-small">Vos souvenirs de 2046 s’effacent : chaque palier de jetons sauve un souvenir du musée.</p>
          <ul class="bjc-col-list" data-ref="col-list"></ul>
          <button type="button" class="bjc-btn bjc-btn--gold" data-act="collection-close">Fermer</button>
        </div>

        <!-- Un souvenir vient d'être sauvé -->
        <div class="bjc-treasure" data-ref="treasure" role="dialog" aria-modal="true" aria-labelledby="bjc-tr-title" hidden>
          <div class="bjc-treasure-card">
            <p class="bjc-intro-kicker" data-ref="tr-kicker">Souvenir sauvé</p>
            <div class="bjc-vitrine" aria-hidden="true"><span data-ref="tr-icon"></span></div>
            <h3 id="bjc-tr-title" data-ref="tr-title"></h3>
            <p class="bjc-tr-year" data-ref="tr-year"></p>
            <p data-ref="tr-text"></p>
            <p class="bjc-tr-finale" data-ref="tr-finale" hidden></p>
            <p class="bjc-tr-bonus" data-ref="tr-bonus" hidden></p>
            <button type="button" class="bjc-btn bjc-btn--gold" data-act="treasure-close">Continuer</button>
          </div>
        </div>

        <!-- Page d'accueil : les bases du blackjack en 5 petites pages -->
        <div class="bjc-intro" data-ref="intro" role="dialog" aria-modal="true" aria-labelledby="bjc-intro-title" hidden>
          <div class="bjc-intro-card">
            <p class="bjc-intro-kicker">Musée des réussites · Salle du Hasard</p>
            <h3 id="bjc-intro-title">${esc(o.title)}</h3>
            ${INTRO_SLIDES.map((sl, i) => `
            <section class="bjc-slide" data-slide="${i}" aria-label="${i + 1} sur ${INTRO_SLIDES.length} : ${sl.title}" ${i ? 'hidden' : ''}>
              <h4>${sl.title}</h4>
              ${sl.html}
            </section>`).join('')}
            <div class="bjc-dots" aria-hidden="true">${INTRO_SLIDES.map((_, i) => `<i data-dot="${i}"></i>`).join('')}</div>
            <div class="bjc-row bjc-intro-nav">
              <button type="button" class="bjc-btn" data-act="intro-prev" data-ref="intro-prev">‹ Retour</button>
              <button type="button" class="bjc-btn bjc-btn--gold" data-act="intro-next" data-ref="intro-next">Suivant ›</button>
            </div>
            <div class="bjc-row bjc-intro-go">
              <button type="button" class="bjc-btn bjc-btn--gold" data-act="intro-guided">Main guidée</button>
              <button type="button" class="bjc-btn" data-act="intro-play">Jouer</button>
            </div>
          </div>
        </div>
      </div>
      <div class="bjc-sr" aria-live="polite" aria-atomic="true" data-ref="live"></div>
    </section>`;
  }

  /* ------------------------------------------------------------------ */
  /* Composant                                                           */
  /* ------------------------------------------------------------------ */

  class BlackjackUI {
    constructor(container, options) {
      this.options = Object.assign({
        title: 'Le Salon de Victoria',
        storageKey: 'bjduel',
        intro: true,            // page d'accueil avec les règles
        globalShortcuts: false,
        fullscreen: false,      // true : le jeu remplit tout son conteneur (page sans défilement)
        cardContent: null,      // (carte) => texte : contenu du projet principal
        onEvent: null,          // (type, data) => void
      }, options);

      this.root = container;
      this.root.innerHTML = template(this.options);
      if (this.options.fullscreen) this.root.querySelector('.bjc').classList.add('bjc--full');
      this.refs = {};
      this.root.querySelectorAll('[data-ref]').forEach((el) => { this.refs[el.dataset.ref] = el; });

      this.sound = new BJ.Sound(this.options.storageKey + '-sound');
      this.music = BJ.Music ? new BJ.Music(this.sound, this.options.storageKey + '-music') : null;
      this.hintsOn = true;
      this.zone = 'main';
      this.avatarIndex = 0;
      this.dealerClicks = 0;
      this.keyBuffer = [];
      this.rendered = { hands: [], dealer: 0, hole: false };
      this.pending = this.emptyPending();
      this.tuto = null;

      this.game = new BJ.Game({
        startingChips: this.options.startingChips,
        storageKey: this.options.storageKey,
        treasures: this.options.treasures, // paliers personnalisés (sinon BJ.TREASURES)
        onEvent: (type, data) => this.onGameEvent(type, data),
      });

      this.bindEvents();
      this.bindDrag();
      this.bindParallax();
      this.syncToggles();
      this.latest = this.game.snapshot();
      this.render();
      if (this.options.intro) this.showIntro();
      else this.say(this.game.croupier.bets());
    }

    emptyPending() { return { speech: [], announce: [], sounds: [], result: null, types: [] }; }

    /* ----------------------- Événements du moteur ----------------------- */

    onGameEvent(type, data) {
      if (this.options.onEvent) this.options.onEvent(type, data);
      if (data && data.state) this.latest = data;
      const p = this.pending;
      const c = this.game.croupier;
      p.types.push(type);

      switch (type) {
        case 'bet':
          if (data.amount) p.sounds.push('chip');
          this.lastZoneAdded = data.zone;
          p.announce.push('Mise : ' + data.bets.main + '.');
          break;
        case 'error':
          p.speech.push(data.message);
          break;
        case 'shuffle':
          p.sounds.push('shuffle');
          p.speech.push('Nouveau sabot.');
          break;
        case 'deal':
          this.rendered = { hands: [], dealer: 0, hole: false };
          this.hint = null;
          this.hideWin();
          this.showResult('', '');
          this.setMood('idle');
          p.speech.push(c.dealt(data.playerHand, data.dealer[0]));
          break;
        case 'turn':
          this.hint = data.hint;
          if (p.types.includes('deal') || p.types.includes('split')) p.speech.push('Carte ?');
          break;
        case 'player-card':
          p.speech.push(cap(c.playerCard(data.card, data.playerHand)));
          break;
        case 'double':
          p.sounds.push('chip');
          p.speech.push(c.double(data.card, data.hands[data.active].value));
          break;
        case 'split':
          p.sounds.push('chip');
          p.speech.push(c.split(data.hands));
          break;
        case 'next-hand':
          p.speech.push(c.nextHand(data.active, data.playerHand));
          break;
        case 'dealer-turn':
          this.hint = null;
          this.setMood('think');
          if (data.hands.length === 1 && !data.hands[0].doubled) p.speech.push(c.stand(data.playerHand));
          break;
        case 'reveal':
          p.speech.push(c.reveal(data.card, data.dealerHand));
          break;
        case 'dealer-card':
          p.speech.push(c.dealerCard(data.card, data.dealerHand));
          break;
        case 'result':
          this.hint = null;
          p.result = data;
          break;
        case 'gift':
          p.speech.push('La maison vous offre ' + data.amount + ' jetons.');
          break;
        case 'treasure':
          (this.treasureQueue = this.treasureQueue || []).push(data.treasure);
          break;
        default: break;
      }
      this.scheduleFlush();
    }

    /** Regroupe les événements d'une même action : un rendu, une annonce. */
    scheduleFlush() {
      if (this.flushScheduled) return;
      this.flushScheduled = true;
      Promise.resolve().then(() => {
        this.flushScheduled = false;
        const delay = this.render();
        const p = this.pending;
        this.pending = this.emptyPending();
        p.sounds.forEach((s) => this.sound.play(s));
        if (p.speech.length) this.say(p.speech.join(' '));
        const after = () => {
          if (p.result) this.handleResult(p.result, p.announce.concat(p.speech));
          else this.announce(p.speech.concat(p.announce).join(' '));
          this.afterEvents(p.types);
        };
        if (p.result) setTimeout(after, delay); else after();
      });
    }

    afterEvents(types) {
      if (types.includes('dealer-turn')) this.runDealer();
      // Un souvenir sauvé s'affiche après l'animation de gain.
      if (types.includes('treasure')) setTimeout(() => this.nextTreasure(), 2600);
      if (!this.tuto) return;
      const step = BJ.TUTORIAL_STEPS[this.tuto.index];
      if (types.includes('result') && step.id !== 'end') {
        this.goToStep(BJ.TUTORIAL_STEPS.findIndex((s) => s.id === 'end'));
      } else if (step.waitFor && step.waitFor.some((t) => types.includes(t))) {
        this.goToStep(this.tuto.index + 1);
      }
    }

    /** La croupière joue action par action, au rythme d'une vraie table. */
    runDealer() {
      clearTimeout(this.dealerTimer);
      const step = () => {
        if (this.game.state !== 'dealer') return;
        this.game.dealerStep();
        if (this.game.state === 'dealer') this.dealerTimer = setTimeout(step, DEALER_DELAY);
      };
      this.dealerTimer = setTimeout(step, 700);
    }

    /** Victoria parle : la bulle change et sa bouche bouge le temps de la phrase. */
    say(text) {
      this.refs.speech.textContent = text;
      const dealer = this.refs.dealer;
      dealer.classList.add('bjc-dealer--talking');
      clearTimeout(this.talkTimer);
      this.talkTimer = setTimeout(() => dealer.classList.remove('bjc-dealer--talking'),
        Math.min(4000, 400 + text.length * 55));
    }
    setMood(mood) { this.refs.dealer.dataset.mood = mood; }

    announce(text) {
      if (!text) return;
      this.refs.live.textContent = '';
      setTimeout(() => { this.refs.live.textContent = text; }, 50);
    }

    handleResult(data, announces) {
      const o = data.outcome;
      const c = this.game.croupier;
      this.lastResult = o.result;
      const line = c.result(o);
      this.say(line);
      announces.push(line, 'Solde : ' + data.chips + ' jetons.');
      this.setMood(o.result === 'win' ? 'happy' : o.result === 'lose' ? 'sad' : 'idle');

      const triple7 = data.player.length === 3 && data.player.every((card) => card.value === 7);
      if (triple7) { this.game.gift(77); announces.push('Triple 7 : 77 jetons bonus.'); }

      if (o.result === 'win') {
        const label = o.type === 'blackjack' ? 'Blackjack ! Gagné' : triple7 ? 'Triple 7 ! Gagné' : 'Vous avez gagné';
        this.showWin(label, o.returned - o.staked + (triple7 ? 77 : 0));
        this.sound.play(o.type === 'blackjack' || triple7 ? 'jackpot' : 'win');
      } else if (o.result === 'lose') {
        // Même grand message qu'une victoire, en rouge, avec la somme perdue.
        this.showWin('Vous avez perdu', o.staked - o.returned, 'lose');
        this.sound.play('lose');
      } else {
        this.showResult('Égalité', 'push');
        this.sound.play('push');
      }
      this.announce(announces.join(' '));
      this.render();
      setTimeout(() => {
        if (this.game.state === 'done') this.say(c.bets());
      }, 2600);
      if (!this.tuto) this.root.querySelector('[data-act="deal"]').focus();
    }

    /* ----------------------------- Rendu ----------------------------- */

    render() {
      const s = this.latest;
      const r = this.refs;
      r.chips.textContent = s.chips;
      const playing = s.state === 'player' || s.state === 'dealer';
      r.bet.textContent = playing ? s.stake : s.bets.main;
      this.renderMuseum(s);
      // Score en haut à droite : vert après une manche gagnée, rouge après une manche perdue.
      r.score.textContent = s.score.player + ' – ' + s.score.dealer;
      r.score.setAttribute('aria-label', 'vous ' + s.score.player + ', banque ' + s.score.dealer);
      r['score-box'].className = 'bjc-score' + (this.lastResult === 'win' ? ' bjc-score--win' : this.lastResult === 'lose' ? ' bjc-score--lose' : '');

      const dDelay = this.renderCards(r['dealer-cards'], s.dealer, 'dealer', !s.holeRevealed);
      const pDelay = this.renderHands(r['player-cards'], s);
      r['player-pill'].hidden = !s.player.length;
      r['player-total'].textContent = !s.player.length ? ''
        : (s.hands.length > 1 ? 'Main ' + (s.active + 1) + ' · ' : '') + totalText(s.playerHand);
      r['dealer-total'].hidden = !s.dealer.length;
      r['dealer-total'].textContent = s.dealer.length ? totalText(s.dealerHand) : '';

      const betting = s.state === 'betting' || s.state === 'done';
      r.betting.hidden = !betting;
      r.actions.hidden = s.state !== 'player';
      r.double.hidden = !s.canDouble;
      r.split.hidden = !s.canSplit;
      this.root.querySelectorAll('[data-zone]').forEach((el) => {
        el.disabled = !betting;
      });
      for (const z of Object.keys(ZONES)) {
        // Sur la case principale : la mise réellement engagée (elle grandit si on double ou divise).
        const amount = z === 'main' && playing ? s.stake : s.bets[z];
        this.renderStack(z, amount);
      }

      this.renderHints();
      this.renderCardInfo(s);

      const focusFree = document.activeElement === document.body || this.root.contains(document.activeElement);
      if (s.state === 'player' && !this.tuto && focusFree && !r.actions.contains(document.activeElement)) {
        r.actions.querySelector('[data-act="hit"]').focus();
      }
      return Math.max(dDelay, pDelay);
    }

    /** Dessine une main ; seules les nouvelles cartes sont animées (sortie du sabot ou retournement). */
    renderCards(container, cards, who, hideSecond, already = cards.length < this.rendered[who] ? 0 : this.rendered[who]) {
      const flipHole = who === 'dealer' && this.rendered.hole && !hideSecond && cards.length > 1;
      const step = reducedMotion() ? 0 : 320;
      let maxDelay = 0;
      container.innerHTML = '';
      cards.forEach((card, i) => {
        const hidden = hideSecond && i === 1;
        const el = cardElement(card, hidden);
        if (this.doubledHand && i === 2) el.classList.add('bjc-card--double'); // carte de doublement posée en travers
        if (i >= already) {
          const delay = (i - already) * step;
          if (step) { el.classList.add('bjc-card--new'); el.style.animationDelay = delay + 'ms'; }
          this.sound.play('card', delay / 1000);
          maxDelay = Math.max(maxDelay, delay + step);
        } else if (flipHole && i === 1) {
          if (step) el.classList.add('bjc-card--flip');
          this.sound.play('card');
          maxDelay = Math.max(maxDelay, step);
        }
        container.appendChild(el);
      });
      if (who === 'dealer') { this.rendered.dealer = cards.length; this.rendered.hole = hideSecond; }
      return maxDelay;
    }

    /** Les mains du joueur : une seule d'habitude, deux côte à côte après une division. */
    renderHands(container, s) {
      container.innerHTML = '';
      container.classList.toggle('bjc-cards--split', s.hands.length > 1);
      // Nouvelle donne : tout est à animer. Division : la 1re carte de chaque main est déjà sur la table.
      if (s.hands.length !== this.rendered.hands.length) {
        this.rendered.hands = s.hands.map(() => (this.rendered.hands.length ? 1 : 0));
      }
      let maxDelay = 0;
      s.hands.forEach((h, i) => {
        const group = document.createElement('div');
        group.className = 'bjc-hand' + (s.hands.length > 1 && i === s.active && s.state === 'player' ? ' bjc-hand--active' : '');
        group.setAttribute('role', 'list');
        group.setAttribute('aria-label', s.hands.length > 1 ? 'Main ' + (i + 1) : 'Vos cartes');
        const already = this.rendered.hands[i] > h.cards.length ? 0 : this.rendered.hands[i];
        this.doubledHand = h.doubled;
        maxDelay = Math.max(maxDelay, this.renderCards(group, h.cards, 'player', false, already));
        this.doubledHand = false;
        this.rendered.hands[i] = h.cards.length;
        if (s.hands.length > 1) {
          const tag = document.createElement('span');
          tag.className = 'bjc-hand-tag';
          tag.setAttribute('aria-hidden', 'true');
          tag.textContent = totalText(h.value) + (h.doubled ? ' · ×2' : '');
          group.appendChild(tag);
        }
        container.appendChild(group);
      });
      return maxDelay;
    }

    /** Pile de jetons sur une case (décomposée en 100 / 50 / 25 / 10 / 5). */
    renderStack(zone, amount) {
      const el = this.root.querySelector('[data-stack="' + zone + '"]');
      const chips = [];
      let rest = amount;
      for (const v of [1000, 500, 100, 50, 25, 10, 5]) {
        while (rest >= v && chips.length < 8) { chips.push(v); rest -= v; }
      }
      const pop = this.lastZoneAdded === zone && !reducedMotion();
      el.innerHTML = chips.map((v, i) =>
        `<i class="bjc-stack-chip bjc-chip--${v}${pop && i === chips.length - 1 ? ' bjc-pop' : ''}" style="bottom:${i * 4}px"></i>`).join('') +
        (amount ? `<b class="bjc-stack-label">${amount}</b>` : '');
    }

    /** Conseil de Victoria (IA) : jauge de risque, chances de la banque, meilleur choix. */
    renderHints() {
      const el = this.refs.hints;
      const h = this.hint;
      el.hidden = !this.hintsOn || !h;
      if (!h) return;
      const risk = Math.round(h.bustIfHit * 100);
      el.innerHTML =
        `<div class="bjc-ring" role="meter" aria-label="Risque de sauter si vous tirez"
              aria-valuemin="0" aria-valuemax="100" aria-valuenow="${risk}" aria-valuetext="${risk} %"
              style="--p:${risk}"><strong>${risk}%</strong><span>risque</span></div>
         <div class="bjc-hint-text">
           <p>Banque saute : <strong>${pct(h.dealerBust)}</strong></p>
           <p class="bjc-badge bjc-badge--${h.action}">${h.label}</p>
         </div>`;
    }

    renderCardInfo(s) {
      const el = this.refs.cardinfo;
      if (!this.options.cardContent || !s.player.length) { el.hidden = true; return; }
      const text = this.options.cardContent(s.player[s.player.length - 1]);
      el.hidden = !text;
      if (text) el.textContent = text;
    }

    /* ----------------------- Musée : paliers et souvenirs ----------------------- */

    /** Barre « Prochain souvenir » en bas à droite + jetons débloqués. */
    renderMuseum(s) {
      const list = s.treasures;
      const next = list.find((t) => !t.unlocked);
      const prev = list.filter((t) => t.unlocked).pop();
      const from = prev ? prev.at : 0;
      const progress = next ? Math.max(0, Math.min(1, (s.chips - from) / (next.at - from))) : 1;
      this.refs.museum.innerHTML =
        `<span class="bjc-museum-slots" aria-hidden="true">${list.map((t) =>
          `<i class="${t.unlocked ? 'on' : ''}">${t.unlocked ? t.icon : '🔒'}</i>`).join('')}</span>
         <span class="bjc-museum-text">${next ? 'Prochain souvenir : <b>' + fmt(next.at) + '</b>' : 'Collection complète !'}</span>
         <span class="bjc-museum-bar" aria-hidden="true"><i style="width:${Math.round(progress * 100)}%"></i></span>`;
      this.refs.museum.setAttribute('aria-label', 'Vitrine du musée : ' + list.filter((t) => t.unlocked).length + ' souvenirs sur ' +
        list.length + (next ? '. Prochain souvenir à ' + next.at + ' jetons.' : '.'));
      // Gros jetons : visibles seulement une fois le souvenir qui les débloque sauvé.
      const unlockedChips = list.filter((t) => t.unlocked && t.chip).map((t) => t.chip);
      this.root.querySelectorAll('[data-chip]').forEach((el) => {
        const v = Number(el.dataset.chip);
        el.hidden = v >= 500 && !unlockedChips.includes(v);
      });
    }

    toggleCollection(open) {
      const r = this.refs;
      r.collection.hidden = !open;
      if (!open) return;
      r['col-list'].innerHTML = this.latest.treasures.map((t) => t.unlocked
        ? `<li class="on"><span class="bjc-col-icon">${t.icon}</span><div><b>${esc(t.title)}</b> <small>${esc(t.year)}</small><p>${esc(t.text)}</p></div></li>`
        : `<li><span class="bjc-col-icon">🔒</span><div><b>Souvenir mystère</b><p>Atteignez ${fmt(t.at)} jetons pour le sauver.</p></div></li>`).join('');
      this.root.querySelector('[data-act="collection-close"]').focus();
    }

    /** Affiche le prochain souvenir sauvé (s'il y en a plusieurs d'un coup, l'un après l'autre). */
    nextTreasure() {
      const r = this.refs;
      if (!r.treasure.hidden) return;
      const t = (this.treasureQueue || []).shift();
      if (!t) return;
      r['tr-kicker'].textContent = t.finale ? 'Souvenir ultime · ' + fmt(t.at) + ' jetons' : 'Souvenir sauvé · ' + fmt(t.at) + ' jetons';
      r['tr-icon'].textContent = t.icon;
      r['tr-title'].textContent = t.title;
      r['tr-year'].textContent = t.year;
      r['tr-text'].textContent = t.text;
      r['tr-finale'].hidden = !t.finale;
      r['tr-finale'].textContent = t.finale || '';
      r['tr-bonus'].hidden = !t.chip;
      r['tr-bonus'].textContent = t.chip ? 'Nouveau jeton débloqué : ' + fmt(t.chip) : '';
      r.treasure.classList.toggle('bjc-treasure--finale', !!t.finale);
      r.treasure.hidden = false;
      this.sound.play('jackpot');
      if (t.finale) { this.coinBurst(); this.setMood('happy'); this.say('Je démissionne. Je pars ouvrir un musée.'); }
      else this.say('Bravo ! Vous avez sauvé ' + t.title.charAt(0).toLowerCase() + t.title.slice(1) + '.');
      this.announce('Souvenir sauvé : ' + t.title + ', ' + t.year + '. ' + t.text + ' ' + (t.finale || '') + ' ' + r['tr-bonus'].textContent);
      setTimeout(() => this.root.querySelector('[data-act="treasure-close"]').focus(), 60);
    }

    closeTreasure() {
      this.refs.treasure.hidden = true;
      if (this.treasureQueue && this.treasureQueue.length) setTimeout(() => this.nextTreasure(), 300);
      else this.root.querySelector('[data-act="deal"]').focus();
    }

    showResult(text, tone) {
      this.refs.result.textContent = text;
      this.refs.result.className = 'bjc-result' + (tone ? ' bjc-result--' + tone : '');
    }

    /**
     * Grand message au centre de la table : « Vous avez gagné » (doré) ou « Vous avez perdu » (rouge),
     * avec la somme qui compte jusqu'à sa valeur.
     */
    showWin(label, amount, tone = 'win') {
      const r = this.refs;
      r['win-label'].textContent = label;
      r.win.classList.toggle('bjc-win--lose', tone === 'lose');
      r.win.hidden = false;
      r.win.classList.remove('bjc-win--on');
      void r.win.offsetWidth; // relance l'animation CSS
      r.win.classList.add('bjc-win--on');
      const target = Math.max(0, amount);
      if (reducedMotion()) { r['win-amount'].textContent = target; return; }
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / 900);
        r['win-amount'].textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      if (tone === 'win') this.coinBurst();
      clearTimeout(this.winTimer);
      this.winTimer = setTimeout(() => this.hideWin(), 3200);
    }

    hideWin() {
      this.refs.win.hidden = true;
      this.refs.win.classList.remove('bjc-win--on');
    }

    /* ----------------------- Accueil et main guidée ----------------------- */

    showIntro() {
      if (this.game.state === 'player' || this.game.state === 'dealer') return;
      this.refs.intro.hidden = false;
      this.say('Bienvenue au salon.');
      this.showSlide(0);
    }

    /** Affiche une page des règles (‹ Retour / Suivant ›, ou flèches gauche / droite). */
    showSlide(index) {
      const n = INTRO_SLIDES.length;
      this.slide = Math.max(0, Math.min(n - 1, index));
      this.root.querySelectorAll('[data-slide]').forEach((el) => { el.hidden = Number(el.dataset.slide) !== this.slide; });
      this.root.querySelectorAll('[data-dot]').forEach((el) => el.classList.toggle('bjc-dot--on', Number(el.dataset.dot) === this.slide));
      const last = this.slide === n - 1;
      this.refs['intro-prev'].disabled = this.slide === 0;
      this.refs['intro-next'].hidden = last;
      this.refs.intro.classList.toggle('bjc-intro--last', last);
      const current = this.root.querySelector('[data-slide="' + this.slide + '"]');
      this.announce(current.getAttribute('aria-label') + '. ' + current.textContent.replace(/\s+/g, ' ').trim());
      const focus = last ? '[data-act="intro-guided"]' : '[data-act="intro-next"]';
      setTimeout(() => this.root.querySelector(focus).focus(), 60);
    }

    closeIntro(guided) {
      this.refs.intro.hidden = true;
      this.say(this.game.croupier.bets());
      if (guided) {
        this.game.clearBet();
        this.tuto = { index: 0 };
        this.renderTuto();
      } else {
        this.root.querySelector('[data-chip="10"]').focus();
      }
    }

    goToStep(index) {
      if (!this.tuto) return;
      if (index >= BJ.TUTORIAL_STEPS.length) { this.endTutorial(); return; }
      this.tuto.index = index;
      this.renderTuto();
    }

    renderTuto() {
      const step = BJ.TUTORIAL_STEPS[this.tuto.index];
      const s = Object.assign({ lastResult: this.lastResult }, this.latest);
      const r = this.refs;
      r.tuto.hidden = false;
      r['tuto-text'].textContent = step.text(s);
      r['tuto-next'].hidden = !step.button;
      r['tuto-next'].textContent = step.button || '';
      this.announce('Main guidée : ' + r['tuto-text'].textContent);
      const target = step.button ? r['tuto-next'] : step.focus ? this.root.querySelector(step.focus) : null;
      if (target) setTimeout(() => target.focus(), 60);
    }

    endTutorial() {
      this.tuto = null;
      this.refs.tuto.hidden = true;
      const focus = this.game.state === 'player' ? '[data-act="hit"]' : '[data-chip="10"]';
      this.root.querySelector(focus).focus();
    }

    /* ----------------------- Interactions ----------------------- */

    bindEvents() {
      // La musique démarre au premier clic (les navigateurs bloquent le son avant).
      this.root.addEventListener('pointerdown', () => { if (this.music) this.music.start(); }, { once: true });
      this.root.addEventListener('click', (e) => {
        if (this.suppressClick) { this.suppressClick = false; return; }
        const chip = e.target.closest('[data-chip]');
        if (chip) { this.placeChip(Number(chip.dataset.chip), this.zone, chip); return; }
        const btn = e.target.closest('[data-act]');
        if (btn) this.action(btn.dataset.act);
      });
      const keyTarget = this.options.globalShortcuts ? document : this.root;
      keyTarget.addEventListener('keydown', (e) => this.onKey(e));
    }

    /** Pose un jeton sur une case ; avec une petite animation de vol depuis le jeton d'origine. */
    placeChip(value, zone, fromEl) {
      const ok = this.game.addToBet(zone, value);
      if (ok && fromEl && !reducedMotion()) this.flyChip(value, fromEl.getBoundingClientRect(), zone);
    }

    flyChip(value, from, zone) {
      const to = this.root.querySelector('[data-stack="' + zone + '"]').getBoundingClientRect();
      const ghost = document.createElement('i');
      ghost.className = 'bjc-ghost bjc-chip--' + value;
      ghost.style.left = from.left + 'px';
      ghost.style.top = from.top + 'px';
      document.body.appendChild(ghost);
      requestAnimationFrame(() => {
        ghost.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(.6)`;
        ghost.style.opacity = '0';
      });
      setTimeout(() => ghost.remove(), 450);
    }

    /**
     * Glisser-déposer des jetons (souris et tactile, via Pointer Events).
     * Un jeton déposé sur une case y est misé ; lâché ailleurs, il revient. Un simple clic mise aussi.
     */
    bindDrag() {
      this.root.addEventListener('pointerdown', (e) => {
        const chip = e.target.closest('[data-chip]');
        if (!chip || e.button > 0) return;
        const value = Number(chip.dataset.chip);
        const startX = e.clientX; const startY = e.clientY;
        let ghost = null;

        const move = (ev) => {
          if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) {
            ghost = document.createElement('i');
            ghost.className = 'bjc-ghost bjc-ghost--drag bjc-chip--' + value;
            document.body.appendChild(ghost);
          }
          if (!ghost) return;
          ghost.style.left = ev.clientX - 28 + 'px';
          ghost.style.top = ev.clientY - 28 + 'px';
          this.root.querySelectorAll('[data-zone]').forEach((z) => z.classList.remove('bjc-spot--over'));
          const over = document.elementFromPoint(ev.clientX, ev.clientY);
          const zone = over && over.closest && over.closest('[data-zone]');
          if (zone) zone.classList.add('bjc-spot--over');
        };
        const up = (ev) => {
          document.removeEventListener('pointermove', move);
          document.removeEventListener('pointerup', up);
          this.root.querySelectorAll('[data-zone]').forEach((z) => z.classList.remove('bjc-spot--over'));
          if (!ghost) return; // simple clic : géré par l'événement "click"
          this.suppressClick = true;
          setTimeout(() => { this.suppressClick = false; }, 0);
          ghost.remove();
          const over = document.elementFromPoint(ev.clientX, ev.clientY);
          const zone = over && over.closest && over.closest('[data-zone]');
          if (zone && this.root.contains(zone)) {
            this.game.addToBet(zone.dataset.zone, value);
          }
        };
        document.addEventListener('pointermove', move);
        document.addEventListener('pointerup', up);
      });
    }

    /** Léger effet de profondeur : le décor bouge un peu avec la souris. */
    bindParallax() {
      const scene = this.refs.scene;
      scene.addEventListener('pointermove', (e) => {
        if (reducedMotion()) return;
        const b = scene.getBoundingClientRect();
        scene.style.setProperty('--mx', ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
        scene.style.setProperty('--my', ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
      });
    }

    action(name) {
      switch (name) {
        case 'deal':
          if (this.tuto && BJ.TUTORIAL_STEPS[this.tuto.index].id !== 'bet') return undefined;
          return this.game.deal(!!this.tuto);
        case 'hit': return this.game.hit();
        case 'stand': return this.game.stand();
        case 'double': return this.game.double();
        case 'split': return this.game.split();
        case 'clear': return this.game.clearBet();
        case 'hints':
          this.hintsOn = !this.hintsOn;
          this.syncToggles();
          this.renderHints();
          return this.announce(this.hintsOn ? 'Conseils activés.' : 'Conseils coupés.');
        case 'sound': this.sound.toggle(); return this.syncToggles();
        case 'music': if (this.music) this.music.toggle(); return this.syncToggles();
        case 'intro': return this.showIntro();
        case 'intro-next': return this.showSlide(this.slide + 1);
        case 'intro-prev': return this.showSlide(this.slide - 1);
        case 'intro-guided': return this.closeIntro(true);
        case 'intro-play': return this.closeIntro(false);
        case 'tuto-next': return this.goToStep(this.tuto ? this.tuto.index + 1 : 0);
        case 'tuto-skip': return this.endTutorial();
        case 'felt': return this.randomFelt();
        case 'avatar': return this.nextAvatar();
        case 'collection': return this.toggleCollection(true);
        case 'collection-close': return this.toggleCollection(false);
        case 'treasure-close': return this.closeTreasure();
        case 'dealer': return this.pokeDealer();
        default: return undefined;
      }
    }

    /** Pas de raccourcis de jeu : seulement Échap (fermer l'accueil) et les easter eggs. */
    onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') {
        if (!this.refs.intro.hidden) { this.closeIntro(false); return; }
        if (!this.refs.treasure.hidden) { this.closeTreasure(); return; }
        if (!this.refs.collection.hidden) { this.toggleCollection(false); return; }
      }
      if (this.refs.intro.hidden) this.trackEasterEggs(e.key.toLowerCase());
    }

    syncToggles() {
      const sound = this.root.querySelector('[data-act="sound"]');
      sound.setAttribute('aria-pressed', String(this.sound.enabled));
      sound.textContent = this.sound.enabled ? '🔊' : '🔇';
      this.root.querySelector('[data-act="hints"]').setAttribute('aria-pressed', String(this.hintsOn));
      const music = this.root.querySelector('[data-act="music"]');
      music.hidden = !this.music;
      if (this.music) music.setAttribute('aria-pressed', String(this.music.enabled));
    }

    /* ----------------------- Easter eggs 🎰 ----------------------- */

    trackEasterEggs(key) {
      this.keyBuffer.push(key);
      if (this.keyBuffer.length > 10) this.keyBuffer.shift();
      if (this.keyBuffer.join(',') === KONAMI.join(',')) {
        this.root.querySelector('.bjc').classList.toggle('bjc--highroller');
        this.sound.play('jackpot');
        this.say('Un High Roller ! Le tapis d’or est pour vous.');
      }
      if (this.keyBuffer.slice(-4).join('') === '1976' && !this.cgiGift) {
        this.cgiGift = true;
        this.game.gift(50);
        this.sound.play('jackpot');
        this.say('1976 : CGI fête ses 50 ans ! La maison vous offre 50 jetons.');
        this.showWin('Joyeux 50 ans CGI', 50);
      }
    }

    randomFelt() {
      let color;
      do { color = FELTS[Math.floor(Math.random() * FELTS.length)]; } while (color === this.felt);
      this.felt = color;
      this.refs.table.style.setProperty('--bjc-felt', color);
      this.sound.play('chip');
      this.announce('Nouveau tapis.');
    }

    nextAvatar() {
      this.avatarIndex = (this.avatarIndex + 1) % AVATARS.length;
      this.refs.avatar.textContent = AVATARS[this.avatarIndex];
    }

    pokeDealer() {
      const lines = [
        'Faites vos jeux… avec des jetons fictifs, bien sûr.',
        'Je ne vois pas mieux que vous : ma carte cachée reste cachée.',
        'La maison gagne toujours… sauf ce soir, peut-être.',
        'Rien ne va plus ! Enfin si, tout va bien.',
      ];
      const line = lines[this.dealerClicks++ % lines.length];
      this.say(line);
      this.announce('Victoria : ' + line);
    }

    /** Pluie de pièces dorées autour du gain. */
    coinBurst() {
      if (reducedMotion()) return;
      const layer = document.createElement('div');
      layer.className = 'bjc-coins';
      layer.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 26; i++) {
        const s = document.createElement('i');
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * 220;
        s.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        s.style.setProperty('--dy', Math.sin(angle) * dist * 0.7 - 60 + 'px');
        s.style.animationDelay = Math.random() * 0.25 + 's';
        layer.appendChild(s);
      }
      this.refs.scene.appendChild(layer);
      setTimeout(() => layer.remove(), 2200);
    }
  }

  /* ----------------------- Petites fonctions ----------------------- */


  function totalText(hand) {
    if (hand.blackjack) return 'Blackjack';
    if (hand.bust) return hand.total + ' · sauté';
    return hand.soft && hand.total !== 21 ? (hand.total - 10) + ' / ' + hand.total : String(hand.total);
  }

  function cardElement(card, hidden) {
    const el = document.createElement('div');
    el.setAttribute('role', 'listitem');
    if (hidden) {
      el.className = 'bjc-card bjc-card--back';
      el.innerHTML = '<span class="bjc-sr">Carte cachée</span>';
      return el;
    }
    el.className = 'bjc-card' + (card.suit.red ? ' bjc-card--red' : '');
    el.innerHTML =
      `<span class="bjc-sr">${esc(BJ.Deck.cardName(card))}</span>
       <span class="bjc-corner" aria-hidden="true">${card.rank.label}<br>${card.suit.symbol}</span>
       <span class="bjc-pip" aria-hidden="true">${card.suit.symbol}</span>
       <span class="bjc-corner bjc-corner--bottom" aria-hidden="true">${card.rank.label}<br>${card.suit.symbol}</span>`;
    return el;
  }

  BJ.mount = function (target, options = {}) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) throw new Error('BlackjackDuel.mount : élément introuvable (' + target + ')');
    return new BlackjackUI(el, options);
  };
})(window.BlackjackDuel = window.BlackjackDuel || {});
