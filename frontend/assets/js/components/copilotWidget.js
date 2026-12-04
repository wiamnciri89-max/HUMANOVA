import { askCopilot } from '../services/copilotService.js';

const JURY_PRESETS = [
  {
    label: '1. Fait réel (CRISPR)',
    query: 'Parle-moi de CRISPR-Cas9 et de son importance médicale.'
  },
  {
    label: '2. Projection 2046 (IA)',
    query: 'Quelle innovation est prévue pour rendre l’IA plus écologique en 2038 ?'
  },
  {
    label: '3. Requête piège (Hors périmètre)',
    query: 'Quelle invention majeure a été créée en 2085 sur Mars ?'
  }
];

export function initCopilotWidget() {
  if (document.getElementById('humanova-copilot')) return;

  const wrapper = document.createElement('div');
  wrapper.id = 'humanova-copilot';
  wrapper.innerHTML = `
    <style>
      .copilot-fab {
        position: fixed;
        right: 1.25rem;
        bottom: 1.25rem;
        z-index: 950;
        background: linear-gradient(135deg, #00f0ff 0%, #a855f7 100%);
        color: #05070f;
        font-weight: 800;
        border: 2px solid #ffffff;
        border-radius: 999px;
        padding: 0.75rem 1.25rem;
        cursor: pointer;
        box-shadow: 0 0 24px rgba(0, 240, 255, 0.55);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9rem;
      }
      .copilot-fab:hover { transform: translateY(-2px); box-shadow: 0 0 32px rgba(0, 240, 255, 0.85); }

      .copilot-drawer {
        position: fixed;
        right: 1.25rem;
        bottom: 5.25rem;
        z-index: 960;
        width: min(420px, calc(100vw - 2.5rem));
        max-height: 80vh;
        overflow-y: auto;
        background: rgba(13, 17, 34, 0.96);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(0, 240, 255, 0.45);
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.75), 0 0 28px rgba(168, 85, 247, 0.3);
        border-radius: 18px;
        padding: 1.25rem;
        color: #f1f5f9;
        display: none;
      }
      .copilot-drawer.is-open { display: block; }

      .copilot-presets {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin: 0.75rem 0;
      }
      .copilot-preset-btn {
        background: rgba(255, 255, 255, 0.08);
        color: #e2e8f0;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 999px;
        padding: 0.3rem 0.7rem;
        font-size: 0.76rem;
        cursor: pointer;
      }
      .copilot-preset-btn:hover { border-color: #00f0ff; color: #fff; }

      .copilot-response {
        margin-top: 1rem;
        padding: 0.95rem;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.18);
        font-size: 0.9rem;
      }
      .cert-badge {
        display: inline-block;
        padding: 0.2rem 0.6rem;
        border-radius: 999px;
        font-size: 0.72rem;
        font-weight: 800;
        text-transform: uppercase;
        margin-bottom: 0.5rem;
      }
      .cert-high { background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid #34d399; }
      .cert-prospective { background: rgba(168, 85, 247, 0.22); color: #e9d5ff; border: 1px solid #c084fc; }
      .cert-uncertain { background: rgba(245, 158, 11, 0.22); color: #fbbf24; border: 1px solid #fbbf24; }
    </style>

    <button type="button" id="copilot-toggle-btn" class="copilot-fab" aria-expanded="false" aria-controls="copilot-panel">
      ✦ Guide-Conservateur IA
    </button>

    <section id="copilot-panel" class="copilot-drawer" role="region" aria-label="Copilote responsable du musée HUMANOVA">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
        <h2 style="font-size:1.05rem; color:#fff;">Guide-Conservateur Responsable</h2>
        <button type="button" id="copilot-close-btn" aria-label="Fermer le copilote" style="background:none; border:none; color:#fff; font-size:1.2rem; cursor:pointer;">✕</button>
      </div>

      <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:0.65rem;">
        Assistant spécialisé dans le catalogue 2006–2046. Distingue les faits avérés des projections et signale ses limites.
      </p>

      <!-- Interrupteur Mode Dégradé / Sobriété -->
      <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.8rem; color:#cbd5e1; margin-bottom:0.75rem; cursor:pointer;">
        <input type="checkbox" id="copilot-offline-toggle">
        Forcer le mode dégradé local (sobriété sans IA externe)
      </label>

      <!-- 3 requêtes de test pour le jury -->
      <div>
        <span style="font-size:0.75rem; font-weight:700; color:#00f0ff; text-transform:uppercase;">Tests rapides (Jury) :</span>
        <div class="copilot-presets">
          ${JURY_PRESETS.map((p, idx) => `
            <button type="button" class="copilot-preset-btn" data-preset-idx="${idx}">${p.label}</button>
          `).join('')}
        </div>
      </div>

      <form id="copilot-form" style="display:flex; flex-direction:column; gap:0.5rem; margin-top:0.5rem;">
        <label for="copilot-input" class="sr-only" style="position:absolute; width:1px; height:1px; overflow:hidden;">Votre question sur le musée</label>
        <input type="text" id="copilot-input" maxlength="400" required placeholder="Ex: Quelle salle parle de l'espace ?"
          style="width:100%; padding:0.6rem 0.85rem; border-radius:10px; background:#070913; color:#fff; border:1px solid rgba(255,255,255,0.3);">
        <button type="submit" class="btn btn--primary" style="padding:0.55rem 1rem; font-size:0.88rem;">Interroger le conservateur</button>
      </form>

      <div id="copilot-output" aria-live="polite"></div>

      <div style="margin-top:0.9rem; padding-top:0.65rem; border-top:1px solid rgba(255,255,255,0.12); display:flex; justify-content:space-between; font-size:0.78rem;">
        <a href="copilot-info.html" style="color:#00f0ff;">Comment marche notre copilote ?</a>
        <span style="color:#94a3b8;">RGPD : 0 donnée stockée</span>
      </div>
    </section>
  `;

  document.body.appendChild(wrapper);

  const toggleBtn = document.getElementById('copilot-toggle-btn');
  const closeBtn = document.getElementById('copilot-close-btn');
  const panel = document.getElementById('copilot-panel');
  const form = document.getElementById('copilot-form');
  const input = document.getElementById('copilot-input');
  const output = document.getElementById('copilot-output');
  const offlineCheck = document.getElementById('copilot-offline-toggle');

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (open) input.focus();
  }

  toggleBtn.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  closeBtn.addEventListener('click', () => setOpen(false));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  // Boutons presets jury
  panel.querySelectorAll('[data-preset-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = JURY_PRESETS[Number(btn.dataset.presetIdx)].query;
      form.dispatchEvent(new Event('submit'));
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;

    output.innerHTML = `<p style="margin-top:0.85rem; color:#00f0ff; font-size:0.85rem;">Analyse documentaire en cours...</p>`;

    try {
      const res = await askCopilot(question, offlineCheck.checked);
      const certLabels = {
        high: '✓ Fait historique sourcé',
        prospective: '✦ Projection prospective (2027–2046)',
        uncertain: '⚠ Incertitude / Limite signalée'
      };

      let actionLink = '';
      if (res.recommendedId) {
        actionLink = `<a href="invention.html?id=${res.recommendedId}" class="btn btn--neon" style="padding:0.4rem 0.85rem; font-size:0.8rem; margin-top:0.65rem;">Ouvrir la fiche recommandée →</a>`;
      } else if (res.recommendedRoom) {
        actionLink = `<a href="collections.html?category=${encodeURIComponent(res.recommendedRoom)}" class="btn btn--neon" style="padding:0.4rem 0.85rem; font-size:0.8rem; margin-top:0.65rem;">Explorer la salle ${res.recommendedRoom} →</a>`;
      }

      output.innerHTML = `
        <div class="copilot-response">
          <span class="cert-badge cert-${res.certainty}">${certLabels[res.certainty] || 'Information'}</span>
          <p style="line-height:1.55; color:#fff;">${res.answer}</p>
          ${actionLink}
          <p style="margin-top:0.65rem; font-size:0.74rem; color:#94a3b8; border-top:1px solid rgba(255,255,255,0.1); padding-top:0.45rem;">
            <strong>Moteur :</strong> ${res.mode}<br>
            <strong>Transparence :</strong> ${res.limitations}
          </p>
        </div>
      `;
    } catch (err) {
      output.innerHTML = `<p role="alert" style="margin-top:0.8rem; color:#f87171;">${err.message}</p>`;
    }
  });
}