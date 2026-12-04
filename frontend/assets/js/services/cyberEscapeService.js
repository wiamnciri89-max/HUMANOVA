<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cyber Escape Challenge — HUMANOVA × AMAN Technologies</title>
  <link rel="stylesheet" href="assets/css/variables.css">
  <link rel="stylesheet" href="assets/css/global.css">
  <style>
    .escape-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.75rem;
      align-items: start;
    }
    @media (min-width: 960px) {
      .escape-layout { grid-template-columns: 0.95fr 1.05fr; }
    }

    /* Conteneur 3D du Noyau Zero-Trust */
    .vault-3d {
      position: relative;
      width: 100%;
      height: 490px;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid rgba(0, 240, 255, 0.35);
      box-shadow: 0 0 35px rgba(0, 240, 255, 0.18);
      background: radial-gradient(circle at center, #111833 0%, #050814 100%);
    }
    .vault-hud {
      position: absolute;
      inset: 0;
      pointer-events: none;
      padding: 1.1rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      z-index: 2;
    }

    /* Terminal SOC */
    .soc-terminal {
      background: rgba(11, 15, 30, 0.88);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(0, 240, 255, 0.35);
      border-radius: var(--radius-md);
      padding: 1.5rem;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.55);
    }
    .soc-code {
      background: #04060e;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-left: 3px solid var(--color-accent);
      border-radius: 8px;
      padding: 1rem;
      font-family: 'Consolas', 'Courier New', monospace;
      font-size: 0.85rem;
      color: #7dd3fc;
      overflow-x: auto;
      white-space: pre-wrap;
      margin: 1rem 0;
    }
    .step-indicators {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }
    @media (min-width: 600px) {
      .step-indicators { grid-template-columns: repeat(6, 1fr); }
    }
    .step-pill {
      text-align: center;
      padding: 0.45rem 0.25rem;
      border-radius: 8px;
      font-size: 0.75rem;
      font-weight: 800;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: var(--color-text-muted);
      transition: all 0.25s ease;
    }
    .step-pill.is-active {
      border-color: var(--color-accent);
      color: #fff;
      background: rgba(0, 240, 255, 0.16);
      box-shadow: 0 0 12px rgba(0, 240, 255, 0.25);
    }
    .step-pill.is-done {
      border-color: #34d399;
      color: #34d399;
      background: rgba(16, 185, 129, 0.16);
    }
  </style>
</head>
<body>
  <header class="navbar">
    <div class="container navbar__inner">
      <a href="index.html" class="navbar__logo">HUMANOVA</a>
      <button id="nav-toggle" class="navbar__toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Ouvrir le menu">☰</button>
      <nav aria-label="Navigation principale">
        <ul id="nav-menu" class="navbar__menu">
          <li><a href="index.html" class="navbar__link">Accueil</a></li>
          <li><a href="museum.html" class="navbar__link">Les Salles 360°</a></li>
          <li><a href="collections.html" class="navbar__link">Collections</a></li>
          <li><a href="plan-musee.html" class="navbar__link">Plan 3D</a></li>
          <li><a href="observatory.html" class="navbar__link">Observatoire</a></li>
          <li><a href="quiz.html" class="navbar__link">Quiz</a></li>
          <li><a href="cyber-escape.html" class="navbar__link" aria-current="page" style="color: var(--color-accent);">Cyber Escape</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container" style="padding-top: var(--spacing-lg);">
    <!-- En-tête du défi AMAN Technologies x SupNum -->
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:1rem; margin-bottom:1.5rem;">
      <div>
        <p style="color: var(--color-neon-pink); font-weight: 800; letter-spacing: 0.15em; font-size: 0.82rem;">
          DÉFI AMAN TECHNOLOGIES • HUB SUPNUM
        </p>
        <h1 style="font-family: var(--font-display); font-size: clamp(1.9rem, 3.5vw, 2.8rem);">
          Cyber Escape Challenge
        </h1>
        <p style="color: var(--color-text-muted); max-width: 68ch;">
          <strong>Protocole AMAN-2046 :</strong> Six pare-feux protégeant les 6 galeries d'HUMANOVA sont compromis. Résolvez chaque énigme en explorant les salles du musée pour restaurer le noyau Zero-Trust.
        </p>
      </div>
      <div style="background: var(--color-surface); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 0.65rem 1.1rem; text-align: right;">
        <span style="font-size: 0.75rem; color: var(--color-text-muted); display:block;">CHRONOMÈTRE SOC</span>
        <strong id="escape-timer" style="font-size: 1.4rem; color: var(--color-accent); font-family: monospace;">00:00</strong>
      </div>
    </div>

    <div class="escape-layout">
      <!-- Visualisation 3D interactive du Noyau de Sécurité (6 Anneaux) -->
      <div>
        <div class="vault-3d" id="vault-canvas" role="img" aria-label="Représentation 3D du noyau temporel protégé par six anneaux de pare-feu">
          <div class="vault-hud">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span id="vault-status-badge" class="badge" style="background: rgba(239,68,68,0.2); color:#fca5a5; border:1px solid #ef4444;">
                ⚠ ALERTE : 6 PARE-FEUX COMPROMIS
              </span>
            </div>
            <div style="background: rgba(6,9,20,0.82); backdrop-filter: blur(8px); padding: 0.75rem 1rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.18); font-size: 0.84rem;">
              <strong style="color: var(--color-accent);">Noyau d'Archives Temporelles (2006–2046)</strong><br>
              <span style="color: var(--color-text-muted);">Chaque catégorie résolue verrouille l'un des 6 boucliers de sécurité.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Terminal interactif des 6 énigmes -->
      <section class="soc-terminal" aria-live="polite">
        <div class="step-indicators">
          <div id="pill-0" class="step-pill is-active">01. Web</div>
          <div id="pill-1" class="step-pill">02. Crypto</div>
          <div id="pill-2" class="step-pill">03. Pwn</div>
          <div id="pill-3" class="step-pill">04. Reverse</div>
          <div id="pill-4" class="step-pill">05. Forensics</div>
          <div id="pill-5" class="step-pill">06. Réseau</div>
        </div>

        <div id="mission-content">
          <p style="color: var(--color-text-muted);">Initialisation du terminal de sécurité...</p>
        </div>
      </section>
    </div>
  </main>

  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <strong>HUMANOVA</strong> × <strong>AMAN Technologies (Nouakchott)</strong> & <strong>SupNum</strong>
        <p style="margin-top:0.2rem;">Cyber Escape Challenge — Nuit de l'Info 2026</p>
      </div>
      <div><a href="about.html">À propos</a> • <a href="privacy.html">RGPD</a></div>
    </div>
  </footer>

  <script src="assets/js/navigation.js"></script>
  <script type="module">
    import { CYBER_MISSIONS, verifyMissionAnswer } from './assets/js/services/cyberEscapeService.js';

    document.addEventListener('DOMContentLoaded', async () => {
      // 1. Scène 3D Three.js chargée dynamiquement avec secours automatique
      const container = document.getElementById('vault-canvas');
      let rings = [];
      let coreMat = null;
      let coreLight = null;

      try {
        const THREE = await import('https://unpkg.com/three@0.160.0/build/three.module.js');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
        camera.position.set(0, 1.3, 8.2);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.insertBefore(renderer.domElement, container.firstChild);

        scene.add(new THREE.AmbientLight(0xffffff, 0.75));
        coreLight = new THREE.PointLight(0xef4444, 4, 22);
        scene.add(coreLight);

        coreMat = new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0x991b1b,
          wireframe: true
        });
        const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), coreMat);
        scene.add(coreMesh);

        rings = [1.55, 1.85, 2.15, 2.45, 2.75, 3.05].map((radius, idx) => {
          const ringMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.035, 16, 80), ringMat);
          ring.rotation.x = Math.PI / 3 + idx * 0.35;
          ring.rotation.y = idx * 0.5;
          scene.add(ring);
          return ring;
        });

        window.addEventListener('resize', () => {
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        });

        function animate3D() {
          requestAnimationFrame(animate3D);
          coreMesh.rotation.y += 0.01;
          coreMesh.rotation.x += 0.005;
          rings.forEach((ring, i) => {
            const dir = i % 2 === 0 ? 1 : -1;
            ring.rotation.z += 0.007 * dir;
            ring.rotation.x += 0.004 * dir;
          });
          renderer.render(scene, camera);
        }
        animate3D();
      } catch (err) {
        console.warn('Rendu 3D indisponible, bascule en mode HUD :', err);
      }

      function update3DVault(solvedCount) {
        rings.forEach((ring, idx) => {
          if (idx < solvedCount) {
            ring.material.color.setHex(0x10b981);
          }
        });
        const badge = document.getElementById('vault-status-badge');
        if (solvedCount === 6) {
          if (coreMat) {
            coreMat.color.setHex(0x00f0ff);
            coreMat.emissive.setHex(0x0284c7);
          }
          if (coreLight) coreLight.color.setHex(0x00f0ff);
          badge.style.background = 'rgba(16,185,129,0.22)';
          badge.style.color = '#34d399';
          badge.style.borderColor = '#10b981';
          badge.textContent = '✓ SYSTÈME SÉCURISÉ : 6/6 BOUCLIERS ACTIFS';
        } else {
          const remaining = 6 - solvedCount;
          badge.style.background = 'rgba(239,68,68,0.2)';
          badge.style.color = '#fca5a5';
          badge.style.borderColor = '#ef4444';
          badge.textContent = `⚠ ALERTE : ${remaining} PARE-FEU${remaining > 1 ? 'X' : ''} COMPROMIS`;
        }
      }

      // 2. Chronomètre SOC
      let seconds = 0;
      const timerEl = document.getElementById('escape-timer');
      let timerInterval = setInterval(tickTimer, 1000);

      function tickTimer() {
        seconds++;
        const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
        const secs = String(seconds % 60).padStart(2, '0');
        timerEl.textContent = `${mins}:${secs}`;
      }

      // 3. Logique de progression des 6 énigmes
      let currentStep = 0;
      const contentEl = document.getElementById('mission-content');

      function renderStep() {
        CYBER_MISSIONS.forEach((_, idx) => {
          const pill = document.getElementById(`pill-${idx}`);
          pill.classList.remove('is-active', 'is-done');
          if (idx < currentStep) pill.classList.add('is-done');
          if (idx === currentStep) pill.classList.add('is-active');
        });

        if (currentStep >= CYBER_MISSIONS.length) {
          clearInterval(timerInterval);
          contentEl.innerHTML = `
            <div style="text-align:center; padding: 1.5rem 0;">
              <span class="badge badge--real" style="margin-bottom:1rem;">MISSION ACCOMPLIE EN ${timerEl.textContent}</span>
              <h2 style="font-family: var(--font-display); font-size: 1.8rem; margin-bottom: 0.75rem;">
                Noyau Temporel Verrouillé & Protégé !
              </h2>
              <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">
                Vous avez maîtrisé les 6 disciplines (<strong>Web Security</strong>, <strong>Cryptographie</strong>, <strong>Pwn</strong>, <strong>Reverse Engineering</strong>, <strong>Forensics</strong> et <strong>Sécurité Réseau</strong>) et sécurisé les 6 galeries du musée HUMANOVA.
              </p>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.85rem;">
                <a href="museum.html" class="btn btn--primary">Explorer les Salles 360°</a>
                <button type="button" id="restart-escape" class="btn btn--ghost">Rejouer la mission</button>
              </div>
            </div>
          `;
          document.getElementById('restart-escape').addEventListener('click', () => {
            currentStep = 0;
            seconds = 0;
            timerEl.textContent = '00:00';
            clearInterval(timerInterval);
            timerInterval = setInterval(tickTimer, 1000);
            rings.forEach(r => r.material.color.setHex(0xef4444));
            if (coreMat) {
              coreMat.color.setHex(0xef4444);
              coreMat.emissive.setHex(0x991b1b);
            }
            if (coreLight) coreLight.color.setHex(0xef4444);
            update3DVault(0);
            renderStep();
          });
          return;
        }

        const m = CYBER_MISSIONS[currentStep];
        contentEl.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.4rem;">
            <span style="color: var(--color-accent); font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em;">
              ${m.category}
            </span>
            <a href="${m.roomUrl}" target="_blank" rel="noopener noreferrer" class="badge badge--real" style="text-decoration:none;">
              🏛 ${m.linkedRoom} ↗
            </a>
          </div>
          <h2 style="font-size: 1.25rem; margin: 0.3rem 0 0.6rem;">${m.title}</h2>
          <p style="color: var(--color-text-muted); font-size: 0.93rem;">${m.story}</p>

          <pre class="soc-code">${m.artifact.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>

          <form id="escape-form">
            <label for="escape-answer" style="display:block; font-weight:700; font-size:0.92rem; margin-bottom:0.45rem;">
              ${m.question}
            </label>
            <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
              <input type="text" id="escape-answer" autocomplete="off" required placeholder="Votre réponse..."
                style="flex:1; min-width:190px; padding:0.65rem 1rem; border-radius:999px; background:#04060e; color:#fff; border:1px solid rgba(0,240,255,0.4);">
              <button type="submit" class="btn btn--primary" style="padding:0.65rem 1.35rem;">Valider</button>
            </div>
          </form>

          <div style="margin-top:0.85rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <button type="button" id="toggle-hint" style="background:none; border:none; color:var(--color-text-muted); text-decoration:underline; font-size:0.82rem; cursor:pointer;">
              Afficher un indice technique
            </button>
            <a href="${m.roomUrl}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem; color:var(--color-accent);">
              Chercher l'indice dans le musée →
            </a>
          </div>
          <p id="hint-text" style="display:none; font-size:0.84rem; color:#fcd34d; margin-top:0.35rem;">💡 ${m.hint}</p>

          <div id="escape-feedback" style="margin-top: 1rem;"></div>
        `;

        document.getElementById('toggle-hint').addEventListener('click', () => {
          const h = document.getElementById('hint-text');
          h.style.display = h.style.display === 'none' ? 'block' : 'none';
        });

        document.getElementById('escape-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const input = document.getElementById('escape-answer').value;
          const result = await verifyMissionAnswer(currentStep, input);
          const fb = document.getElementById('escape-feedback');

          if (result.valid) {
            update3DVault(currentStep + 1);
            fb.innerHTML = `
              <div style="background: rgba(16,185,129,0.15); border: 1px solid #34d399; border-radius: 10px; padding: 0.9rem;">
                <p style="color:#34d399; font-weight:700; margin-bottom:0.35rem;">✓ Bouclier ${currentStep + 1}/6 restauré !</p>
                <p style="font-size:0.88rem; color:#e2e8f0; margin-bottom:0.75rem;">${result.message}</p>
                <button type="button" id="next-mission-btn" class="btn btn--primary" style="padding:0.5rem 1.1rem; font-size:0.85rem;">
                  ${currentStep + 1 < CYBER_MISSIONS.length ? 'Passer à l’énigme suivante →' : 'Finaliser la sécurisation ✓'}
                </button>
              </div>
            `;
            document.getElementById('next-mission-btn').addEventListener('click', () => {
              currentStep++;
              renderStep();
            });
          } else {
            fb.innerHTML = `
              <p role="alert" style="color:#fca5a5; background:rgba(239,68,68,0.15); border:1px solid #ef4444; padding:0.65rem 0.9rem; border-radius:8px; font-size:0.88rem;">
                ✕ ${result.message}
              </p>
            `;
          }
        });
      }

      renderStep();
    });
  </script>
</body>
</html>