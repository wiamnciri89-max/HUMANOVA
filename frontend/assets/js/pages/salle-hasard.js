/**
 * salle-hasard.js — Salle 07 : Hasard (visite 3D de museum.html).
 *
 * Ce fichier ne dépend pas de Three.js : museum.html lui demande
 *   - la description de la salle (SalleHasard.room),
 *   - les 6 tableaux à accrocher (SalleHasard.items()), verrouillés ou non,
 * et lui signale les clics (tableau, table centrale, portail).
 *
 * Le blackjack de Victoria (dossier assets/blackjack-duel) s'ouvre en plein écran.
 * Chaque palier gagné (1 000, 2 000, 5 000, 10 000 jetons) restaure des tableaux,
 * et ils restent restaurés sur cet appareil (localStorage).
 *
 * Pour changer le contenu : modifier ITEMS et SECRET ci-dessous.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 1. Contenu                                                          */
  /* ------------------------------------------------------------------ */

  // La salle, au même format que data/rooms.json
  const ROOM = {
    id: 'salle-07',
    number: 'Salle 07',
    name: 'Hasard',
    category: 'Hasard',
    color: '#ff2a85',
    colorName: 'Magenta',
    summary: 'Les grandes découvertes faites par accident. Jouez contre Victoria pour restaurer les souvenirs effacés.',
    hasard: true,
  };

  // palier = id du souvenir dans blackjack-duel/src/treasures.js (null = toujours ouvert)
  const PALIERS = { ciel: 1000, origines: 2000, planete: 5000, secret: 10000 };

  // Les 6 tableaux (souvenirs du futur, 2026–2046), dans l'ordre des emplacements : mur gauche (entrée → fond), puis mur droit.
  const ITEMS = [
    {
      id: 'larves', palier: null, icon: '🐛', year: '2028', color: '#34d399',
      title: 'Les larves qui recyclent le plastique',
      text: 'Un agent de déchetterie remarque que des sacs plastique stockés près de vieilles ruches sont criblés de trous. Les larves qui y vivent digèrent le plastique : elles deviennent la première « usine vivante » de recyclage.',
    },
    {
      id: 'radio', palier: 'ciel', icon: '📡', year: '2031', color: '#00f0ff',
      title: 'Le radioamateur et l’exoplanète',
      text: 'En réglant mal son antenne, un radioamateur capte un signal régulier. Ce n’est pas un message extraterrestre, mais le reflet d’une planète couverte d’océan, autour d’une étoile voisine.',
    },
    {
      id: 'comete', palier: 'ciel', icon: '☄️', year: '2033', color: '#00f0ff',
      title: 'La comète du selfie',
      text: 'Une adolescente prend une photo de nuit pour ses réseaux sociaux. Une IA de tri d’images repère un point flou : c’est une comète venue d’un autre système solaire.',
    },
    {
      id: 'metro', palier: 'origines', icon: '🦴', year: '2030', color: '#a855f7',
      title: 'Le village sous le métro',
      text: 'Un tunnelier du métro s’arrête en panne au mauvais endroit. En réparant, les ouvriers tombent sur un village préhistorique intact, avec ses foyers et ses outils.',
    },
    {
      id: 'graines', palier: 'origines', icon: '🌱', year: '2036', color: '#a855f7',
      title: 'Les graines du glacier',
      text: 'Une randonneuse ramasse des graines libérées par la fonte d’un glacier et les plante dans son jardin, par curiosité. Elles germent : ce sont des plantes disparues depuis 30 000 ans.',
    },
    {
      id: 'riz', palier: 'planete', icon: '🌾', year: '2038', color: '#ff7b00',
      title: 'Le riz qui a soif de rien',
      text: 'Dans une serre de recherche, une erreur de dosage laisse des plants de riz presque sans eau pendant un mois. L’un d’eux survit et pousse quand même : il devient la base d’un riz qui consomme dix fois moins d’eau.',
    },
  ];

  // Derrière le portail, à 10 000 jetons : la salle secrète de 2046
  const SECRET = [
    { icon: '💊', year: '2029', title: 'L’antibiotique trouvé par erreur', text: 'Une IA chargée d’inventer un colorant textile propose une molécule ratée… qui tue les bactéries résistantes à tous les antibiotiques connus.' },
    { icon: '🌊', year: '2041', title: 'Les océans commencent à se nettoyer', text: 'Les larves de 2028 ont inspiré des enzymes qui recyclent les plastiques à l’infini ; les premières zones d’océan sont déclarées « sans microplastique ».' },
    { icon: '☕', year: '2043', title: 'Le café supraconducteur', text: 'Une étudiante renverse son café sur un échantillon oublié : le mélange conduit l’électricité sans perte à température ambiante.' },
    { icon: '🃏', egg: true, title: 'Victoria démissionne', text: 'Vous avez battu la banque, ce qui n’arrive même pas en 2046. Victoria pose ses cartes : « Je démissionne. Je pars ouvrir un musée. »' },
  ];

  /* ------------------------------------------------------------------ */
  /* 2. Sauvegarde                                                       */
  /* ------------------------------------------------------------------ */
  const STORE = 'humanova-salle-hasard';
  let state = { open: [], record: 0 };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(STORE)) || {}); } catch (e) { /* ignoré */ }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignoré */ } };
  const isOpen = (palier) => !palier || state.open.includes(palier);
  const fmt = (n) => n.toLocaleString('fr-FR');

  /* ------------------------------------------------------------------ */
  /* 3. Images des tableaux (dessinées dans un canvas)                   */
  /* ------------------------------------------------------------------ */
  const EMOJI_FONT = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';

  // Coupe un texte en lignes qui tiennent dans maxWidth
  function wrap(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    words.forEach((w) => {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function paintOpen(item) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 694;
    const g = c.getContext('2d');
    const bg = g.createRadialGradient(512, 300, 40, 512, 347, 700);
    bg.addColorStop(0, '#1e2140');
    bg.addColorStop(1, '#070913');
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 694);
    // halo de couleur
    const halo = g.createRadialGradient(512, 250, 10, 512, 250, 300);
    halo.addColorStop(0, item.color + 'aa');
    halo.addColorStop(1, item.color + '00');
    g.fillStyle = halo; g.fillRect(0, 0, 1024, 694);
    // bordure néon
    g.strokeStyle = item.color; g.lineWidth = 10; g.shadowColor = item.color; g.shadowBlur = 30;
    g.strokeRect(24, 24, 976, 646); g.shadowBlur = 0;
    g.textAlign = 'center';
    g.font = `200px ${EMOJI_FONT}`;
    g.fillText(item.icon, 512, 250);
    g.fillStyle = item.color; g.font = 'bold 54px Georgia, serif';
    g.fillText(item.year, 512, 335);
    g.fillStyle = '#ffffff'; g.font = 'bold 48px "Segoe UI", sans-serif';
    wrap(g, item.title, 880).slice(0, 2).forEach((l, i) => g.fillText(l, 512, 405 + i * 56));
    g.fillStyle = '#d8b4fe'; g.font = 'bold 30px "Segoe UI", sans-serif';
    g.fillText('✦ SOUVENIR DU FUTUR · TROUVÉ PAR HASARD', 512, 540);
    return c.toDataURL();
  }

  function paintLocked(item) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 694;
    const g = c.getContext('2d');
    g.fillStyle = '#0b0d18'; g.fillRect(0, 0, 1024, 694);
    // brouillard : taches floues aléatoires
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * 1024, y = Math.random() * 694, r = 60 + Math.random() * 160;
      const f = g.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, 'rgba(148,163,184,0.16)');
      f.addColorStop(1, 'rgba(148,163,184,0)');
      g.fillStyle = f; g.fillRect(0, 0, 1024, 694);
    }
    g.setLineDash([22, 14]); g.strokeStyle = 'rgba(255,42,133,0.7)'; g.lineWidth = 6;
    g.strokeRect(30, 30, 964, 634); g.setLineDash([]);
    g.textAlign = 'center';
    g.font = `150px ${EMOJI_FONT}`;
    g.fillText('🔒', 512, 220);
    g.fillStyle = '#e2e8f0'; g.font = 'bold 62px Georgia, serif';
    g.fillText('Souvenir effacé', 512, 330);
    g.fillStyle = '#ff2a85'; g.font = 'bold 44px "Segoe UI", sans-serif';
    g.fillText(`Atteignez ${fmt(PALIERS[item.palier])} jetons`, 512, 405);
    g.fillStyle = '#94a3b8'; g.font = '34px "Segoe UI", sans-serif';
    g.fillText('à la table de Victoria pour le restaurer', 512, 460);
    return c.toDataURL();
  }

  // Panneau affiché au-dessus de la table centrale
  function paintTableSign() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 300;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(7,9,19,0.92)'; g.fillRect(0, 0, 1024, 300);
    g.strokeStyle = '#ff2a85'; g.lineWidth = 10; g.shadowColor = '#ff2a85'; g.shadowBlur = 40;
    g.strokeRect(12, 12, 1000, 276); g.shadowBlur = 0;
    g.textAlign = 'center';
    g.fillStyle = '#ffffff'; g.font = `bold 84px Georgia, serif`;
    g.fillText('🃏 Table de Victoria', 512, 130);
    g.fillStyle = '#00f0ff'; g.font = 'bold 46px "Segoe UI", sans-serif';
    g.fillText('Cliquez pour jouer · jetons fictifs', 512, 220);
    return c;
  }

  /* ------------------------------------------------------------------ */
  /* 4. Table de jeu plein écran + salle secrète                         */
  /* ------------------------------------------------------------------ */
  let overlay = null, secretBox = null, toastEl = null, ui = null, lastFocus = null, unlockedNow = [];

  function el(html) {
    const d = document.createElement('div');
    d.innerHTML = html.trim();
    return d.firstChild;
  }

  function buildOverlay() {
    overlay = el(`
      <div class="sh-table" role="dialog" aria-modal="true" aria-labelledby="sh-table-title" hidden>
        <div class="sh-table__bar">
          <p id="sh-table-title" class="sh-table__title">🎰 Salle 07 · Hasard <span>· la table de Victoria</span></p>
          <ol class="sh-table__wings" aria-label="Paliers restaurés"></ol>
          <button type="button" class="sh-table__leave" data-sh-close>Retour à la salle →</button>
        </div>
        <div class="sh-table__game" id="sh-blackjack"></div>
        <div class="sh-toast" role="status" aria-live="polite"></div>
      </div>`);
    document.body.appendChild(overlay);
    toastEl = overlay.querySelector('.sh-toast');
    overlay.querySelector('[data-sh-close]').addEventListener('click', closeGame);

    secretBox = el(`
      <div class="sh-secret" role="dialog" aria-modal="true" aria-labelledby="sh-secret-title" hidden>
        <div class="sh-secret__box">
          <button type="button" class="sh-secret__close" aria-label="Fermer" data-sh-secret-close>✕</button>
          <p class="sh-secret__kicker">🔮 Derrière le portail · 10 000 jetons</p>
          <h2 id="sh-secret-title">La salle secrète de 2046</h2>
          <p class="sh-secret__lead">Vous avez battu la banque. Voici les hasards heureux que vous avez vus en 2046… avant qu’ils ne s’effacent.</p>
          <div class="sh-secret__grid">
            ${SECRET.map((s, i) => `
              <article class="sh-secret__item" style="--i:${i}">
                <div class="sh-secret__icon" aria-hidden="true">${s.icon}</div>
                <span class="badge badge--fiction">${s.egg ? '🎰 Easter egg' : '✦ Projection · ' + s.year}</span>
                <h3>${s.title}</h3>
                <p>${s.text}</p>
              </article>`).join('')}
          </div>
        </div>
      </div>`);
    document.body.appendChild(secretBox);
    secretBox.addEventListener('click', (e) => {
      if (e.target === secretBox || e.target.closest('[data-sh-secret-close]')) closeSecret();
    });

    // Échap : fermer la salle secrète, ou quitter la table (sauf si une fenêtre du jeu est ouverte)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!secretBox.hidden) { closeSecret(); return; }
      if (overlay.hidden || !ui) return;
      const r = ui.refs;
      if (r.intro.hidden && r.treasure.hidden && r.collection.hidden) closeGame();
    }, { capture: true });
  }

  function renderWings() {
    if (!overlay) return;
    overlay.querySelector('.sh-table__wings').innerHTML = Object.keys(PALIERS).map((p) => `
      <li class="${isOpen(p) ? 'is-open' : ''}" title="${fmt(PALIERS[p])} jetons">
        <span aria-hidden="true">${isOpen(p) ? '★' : '🔒'}</span>
        <span class="sh-sr">${fmt(PALIERS[p])} jetons : ${isOpen(p) ? 'restauré' : 'verrouillé'}</span>
      </li>`).join('');
  }

  function openGame() {
    if (!overlay) buildOverlay();
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('sh-no-scroll');
    renderWings();
    if (!ui) {
      // Astuce jury : museum.html?jetons=9900 pour tester vite les derniers paliers
      const depart = Number(new URLSearchParams(location.search).get('jetons')) || undefined;
      ui = window.BlackjackDuel.mount('#sh-blackjack', {
        title: 'La table de Victoria',
        storageKey: 'humanova-bj',
        startingChips: depart,
        fullscreen: true,
        onEvent: onGameEvent,
      });
    } else if (ui.music) {
      ui.music.start();
    }
    overlay.querySelector('[data-sh-close]').focus();
  }

  function closeGame() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove('sh-no-scroll');
    if (ui && ui.music) ui.music.stop();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (unlockedNow.length) {
      api.onChange();      // museum.html redessine les tableaux
      if (unlockedNow.includes('secret')) setTimeout(openSecret, 600);
      unlockedNow = [];
    }
  }

  function onGameEvent(type, data) {
    if (data && typeof data.chips === 'number' && data.chips > state.record) {
      state.record = data.chips;
      save();
    }
    if (type !== 'treasure') return;
    const id = data.treasure.id;
    if (!(id in PALIERS) || state.open.includes(id)) return;
    state.open.push(id);
    save();
    unlockedNow.push(id);
    renderWings();
    const n = ITEMS.filter((it) => it.palier === id).length;
    toast(id === 'secret'
      ? '🔮 Le portail du fond s’est ouvert : la salle secrète vous attend !'
      : `✨ ${n} souvenir${n > 1 ? 's' : ''} restauré${n > 1 ? 's' : ''} dans la salle !`);
  }

  let toastTimer = null;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 5000);
  }

  function openSecret() {
    if (!overlay) buildOverlay();
    lastFocus = document.activeElement;
    secretBox.hidden = false;
    secretBox.querySelector('[data-sh-secret-close]').focus();
  }
  function closeSecret() {
    secretBox.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ------------------------------------------------------------------ */
  /* 5. Fiche (inspecteur de museum.html)                                */
  /* ------------------------------------------------------------------ */
  // Remplit la fiche « artwork-inspector » de museum.html
  function fillInspector(badgeClass, badgeText, title, text, linkText) {
    const badge = document.getElementById('insp-badge');
    badge.className = 'badge ' + badgeClass;
    badge.textContent = badgeText;
    document.getElementById('insp-title').textContent = title;
    document.getElementById('insp-desc').textContent = text;
    const link = document.getElementById('insp-link');
    link.href = '#jouer-victoria';      // repéré plus bas : ouvre le jeu au lieu d'une page
    link.textContent = linkText;
    document.getElementById('artwork-inspector').classList.add('is-visible');
  }

  // Les boutons « Jouer » (fiche du tableau, carte de la salle 07) ouvrent le jeu
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-sh-play]')) { openGame(); return; }
    const link = e.target.closest('#insp-link');
    if (link && link.getAttribute('href') === '#jouer-victoria') {
      e.preventDefault();
      openGame();
    }
  });

  /* ------------------------------------------------------------------ */
  /* 6. Ce que museum.html utilise                                       */
  /* ------------------------------------------------------------------ */
  const api = {
    room: ROOM,

    // Les 6 tableaux, au format des inventions (image = dessin du canvas)
    items() {
      return ITEMS.map((it) => {
        const open = isOpen(it.palier);
        return {
          id: it.id,
          hasard: true,
          locked: !open,
          year: open ? it.year : '????',
          title: open ? it.title : `Souvenir effacé (${fmt(PALIERS[it.palier])} jetons)`,
          image: open ? paintOpen(it) : paintLocked(it),
          source: it,
        };
      });
    },

    tableSign: paintTableSign,
    secretOpen: () => isOpen('secret'),

    // Clic sur un tableau de la salle
    inspect(item) {
      const it = item.source;
      if (item.locked) {
        fillInspector('badge--fiction', '🔒 Souvenir effacé', 'Ce souvenir s’est effacé…',
          `Atteignez ${fmt(PALIERS[it.palier])} jetons à la table de Victoria pour le restaurer. Au début, Victoria vous aide ; à 5 000 jetons, ce sont les vraies règles du casino.`,
          '🃏 Jouer avec Victoria');
      } else {
        fillInspector('badge--fiction', `✦ Projection • ${it.year}`, it.title, it.text, '🃏 Restaurer d’autres souvenirs');
      }
    },

    // Message d'accueil quand on entre dans la salle
    welcome() {
      const count = ITEMS.filter((it) => isOpen(it.palier)).length;
      if (count === ITEMS.length) {
        fillInspector('badge--fiction', '🎰 Salle 07 · Hasard', 'Tous les souvenirs sont restaurés !',
          isOpen('secret')
            ? 'Bravo, vous avez battu la banque. Cliquez sur le portail doré au fond de la salle pour entrer dans la salle secrète de 2046.'
            : 'Les 6 tableaux sont de retour. Il reste un mystère : le portail du fond, qui ne s’ouvre qu’à 10 000 jetons…',
          '🃏 Rejouer avec Victoria');
        return;
      }
      fillInspector('badge--fiction', '🎰 Salle 07 · Hasard', 'Bienvenue dans la Salle du Hasard',
        `Ces découvertes sont nées d’un accident, mais vos souvenirs de 2046 s’effacent : ${count} tableau${count > 1 ? 'x' : ''} sur ${ITEMS.length} encore visible${count > 1 ? 's' : ''}. Cliquez sur la table au centre pour jouer contre Victoria (jetons fictifs) et les restaurer.`,
        '🃏 Jouer avec Victoria');
    },

    // Clic sur le portail du fond
    portal() {
      if (isOpen('secret')) { openSecret(); return; }
      fillInspector('badge--fiction', '🔮 Portail scellé', 'Une salle secrète ?',
        'Le portail ne s’ouvrira qu’à 10 000 jetons. On raconte que derrière se cachent vos souvenirs les plus lointains, ceux de 2046…',
        '🃏 Jouer avec Victoria');
    },

    openGame,
    get jeu() { return ui; },   // accès au blackjack depuis la console (débogage)
    onChange() {},        // remplacé par museum.html
  };

  window.SalleHasard = api;
})();
