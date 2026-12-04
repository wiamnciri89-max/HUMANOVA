import { getAllInventions, getInventionById } from '../services/inventionService.js';

document.addEventListener('DOMContentLoaded', async () => {
  const detailContainer = document.getElementById('invention-detail');
  const relatedContainer = document.getElementById('related-inventions');
  const breadcrumb = document.getElementById('breadcrumb-title');

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    detailContainer.innerHTML = `<p role="alert">Aucun identifiant d'invention précisé. <a href="collections.html">Retour aux collections</a>.</p>`;
    return;
  }

  try {
    const item = await getInventionById(id);
    if (!item) {
      detailContainer.innerHTML = `<p role="alert">Cette pièce n'existe pas dans nos archives. <a href="collections.html">Retour aux collections</a>.</p>`;
      return;
    }

    document.title = `${item.title} (${item.year}) — HUMANOVA`;
    if (breadcrumb) breadcrumb.textContent = item.title;

    const isReal = item.type === 'real';
    const sourcesHtml = isReal && item.sources?.length
      ? `<h3>Sources documentaires</h3>
         <ul style="margin-left: 1.25rem; margin-top: 0.5rem;">
           ${item.sources.map(src => `<li><a href="${src}" target="_blank" rel="noopener noreferrer">${src}</a></li>`).join('')}
         </ul>`
      : `<p style="font-style: italic; color: var(--color-fiction-text); background: var(--color-fiction-bg); padding: 0.75rem; border-radius: var(--radius-sm);">
           Note éditoriale : Cette réalisation est une projection prospective imaginée pour la période 2027–2046.
         </p>`;

    detailContainer.innerHTML = `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; margin-bottom: 1rem;">
        <span class="badge badge--${item.type}">${isReal ? '✓ Fait historique avéré' : '✦ Scénario prospectif'}</span>
        <span style="font-weight: 700; font-size: 1.1rem;">Année : ${item.year}</span>
        <span style="color: var(--color-accent); font-weight: 600;">• ${item.category}</span>
      </div>
      <h1 style="font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.5rem); margin-bottom: 1rem;">${item.title}</h1>
      <p style="font-size: 1.15rem; line-height: 1.7; margin-bottom: 1.5rem; max-width: 70ch;">${item.description}</p>
      <hr style="border: 0; border-top: 1px solid var(--color-border); margin: 1.5rem 0;">
      ${sourcesHtml}
      <div style="margin-top: 2rem;">
        <a href="collections.html" class="btn btn--outline">← Retour au catalogue</a>
      </div>
    `;

    // Fiches similaires
    const all = await getAllInventions();
    const related = all.filter(other => other.category === item.category && other.id !== item.id).slice(0, 3);
    relatedContainer.innerHTML = related.length
      ? related.map(rel => `
          <article style="background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: var(--spacing-md);">
            <span class="badge badge--${rel.type}">${rel.year}</span>
            <h3 style="font-size: 1.05rem; margin: 0.5rem 0;">${rel.title}</h3>
            <a href="invention.html?id=${rel.id}">Voir la fiche →</a>
          </article>
        `).join('')
      : `<p style="color: var(--color-text-muted);">Aucune autre pièce dans cette catégorie pour le moment.</p>`;

  } catch (err) {
    detailContainer.innerHTML = `<p role="alert">Erreur lors du chargement de la fiche.</p>`;
  }
});