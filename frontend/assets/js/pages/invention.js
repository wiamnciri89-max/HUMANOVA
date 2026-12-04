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
    const needBlock = item.need
      ? `<div style="background: rgba(255,255,255,0.06); border-left: 3px solid var(--color-accent); padding: 1rem; border-radius: var(--radius-sm); margin-bottom: 1.5rem;">
           <strong style="color: var(--color-accent); display: block; margin-bottom: 0.25rem;">Défi humain & Besoin couvert :</strong>
           <span>${item.need}</span>
         </div>`
      : '';

    const sourcesHtml = isReal && item.sources?.length
      ? `<h3>Sources documentaires</h3>
         <ul style="margin-left: 1.25rem; margin-top: 0.5rem;">
           ${item.sources.map(src => `<li><a href="${src}" target="_blank" rel="noopener noreferrer">${src}</a></li>`).join('')}
         </ul>`
      : `<p style="color: var(--color-fiction-text); background: var(--color-fiction-bg); border: 1px solid var(--color-fiction-border); padding: 0.85rem; border-radius: var(--radius-sm);">
           <strong>Repère éditorial :</strong> Cette réalisation est un scénario prospectif (2026–2046) appuyé sur les avancées scientifiques documentées en 2026.
         </p>`;

    detailContainer.innerHTML = `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; margin-bottom: 1rem;">
        <span class="badge badge--${item.type}">${isReal ? '✓ Base réelle (2026)' : '✦ Projection (2026–2046)'}</span>
        <span style="font-weight: 700; font-size: 1.1rem;">Horizon : ${item.year}</span>
        <span style="color: var(--color-accent); font-weight: 600;">• ${item.category}</span>
      </div>
      <h1 style="font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.5rem); margin-bottom: 1.25rem;">${item.title}</h1>
      <img src="${item.image}" alt="Illustration de ${item.title}"
           style="width: 100%; max-height: 380px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 1.5rem; border: 1px solid rgba(255,255,255,0.3);">
      ${needBlock}
      <p style="font-size: 1.12rem; line-height: 1.75; margin-bottom: 1.5rem; max-width: 72ch;">${item.description}</p>
      <hr style="border: 0; border-top: 1px solid var(--color-border); margin: 1.5rem 0;">
      ${sourcesHtml}
      <div style="margin-top: 2rem;">
        <a href="collections.html" class="btn btn--outline">← Retour au catalogue</a>
      </div>
    `;

    const all = await getAllInventions();
    const related = all.filter(other => other.category === item.category && other.id !== item.id).slice(0, 3);
    relatedContainer.innerHTML = related.length
      ? related.map(rel => `
          <article style="border-radius: var(--radius-md); padding: var(--spacing-md);">
            <img src="${rel.image}" alt="${rel.title}" loading="lazy"
                 style="width: 100%; height: 140px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 0.75rem;">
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