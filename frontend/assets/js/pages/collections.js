import { getAllInventions, filterAndSortInventions, createOfflineSvg } from '../services/inventionService.js?v=3';

document.addEventListener('DOMContentLoaded', async () => {
  const searchInput = document.getElementById('filter-search');
  const categorySelect = document.getElementById('filter-category');
  const typeSelect = document.getElementById('filter-type');
  const periodSelect = document.getElementById('filter-period');
  const sortSelect = document.getElementById('filter-sort');
  const resetBtn = document.getElementById('filter-reset');
  const resultsCount = document.getElementById('results-count');
  const gridContainer = document.getElementById('collections-grid');

  let allInventions = [];

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('category') && categorySelect) {
    categorySelect.value = urlParams.get('category');
  }

  function renderCards(items) {
    if (resultsCount) {
      resultsCount.textContent = `${items.length} invention${items.length > 1 ? 's' : ''} trouvée${items.length > 1 ? 's' : ''}`;
    }

    if (items.length === 0) {
      gridContainer.innerHTML = `
        <div role="status" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: var(--color-surface); border: 1px dashed var(--color-border); border-radius: var(--radius-md);">
          <h3>Aucune pièce ne correspond à votre recherche</h3>
          <p style="color: var(--color-text-muted); margin: 0.5rem 0 1rem;">Essayez d'élargir vos critères ou de réinitialiser les filtres.</p>
          <button type="button" id="empty-reset-btn" class="btn btn--primary">Réinitialiser les filtres</button>
        </div>
      `;
      document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);
      return;
    }

    gridContainer.innerHTML = items.map(item => {
      const safeFallback = item.fallbackImage || createOfflineSvg(item.category, item.year);
      return `
        <article class="invention-card" style="border-radius: var(--radius-md); padding: var(--spacing-md); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="width: 100%; height: 175px; border-radius: var(--radius-sm); overflow: hidden; margin-bottom: 0.85rem; border: 1px solid rgba(255,255,255,0.25); background: #161826;">
              <img src="${item.image || safeFallback}"
                   alt="Illustration : ${item.title}"
                   data-fallback="${safeFallback}"
                   onerror="if (this.src !== this.dataset.fallback) { this.src = this.dataset.fallback; }"
                   style="width: 100%; height: 100%; object-fit: cover; display: block;">
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
              <span class="badge badge--${item.type}">
                ${item.type === 'real' ? '✓ Base réelle' : '✦ Prospectif'}
              </span>
              <span style="font-weight: 700; color: var(--color-primary);">${item.year}</span>
            </div>
            <p style="font-size: 0.8rem; color: var(--color-accent); font-weight: 600; margin-bottom: 0.25rem;">${item.category}</p>
            <h2 style="font-size: 1.15rem; margin-bottom: 0.5rem;">${item.title}</h2>
            <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-bottom: 1.25rem;">${item.description}</p>
          </div>
          <a href="invention.html?id=${item.id}" class="btn btn--outline" style="text-align: center;">Consulter la fiche →</a>
        </article>
      `;
    }).join('');
  }

  function applyFilters() {
    const filtered = filterAndSortInventions(allInventions, {
      query: searchInput?.value || '',
      category: categorySelect?.value || 'all',
      type: typeSelect?.value || 'all',
      period: periodSelect?.value || 'all',
      sort: sortSelect?.value || 'year-asc'
    });
    renderCards(filtered);
  }

  function resetFilters() {
    if (searchInput) searchInput.value = '';
    if (categorySelect) categorySelect.value = 'all';
    if (typeSelect) typeSelect.value = 'all';
    if (periodSelect) periodSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'year-asc';
    applyFilters();
  }

  try {
    gridContainer.innerHTML = `<p role="status">Chargement des collections du musée...</p>`;
    allInventions = await getAllInventions();
    applyFilters();
  } catch (error) {
    if (resultsCount) resultsCount.textContent = 'Erreur';
    gridContainer.innerHTML = `
      <div role="alert" style="grid-column: 1 / -1; padding: 2rem; background: rgba(220, 38, 38, 0.2); color: #fecaca; border: 1px solid #f87171; border-radius: var(--radius-md);">
        <strong>Erreur de chargement :</strong> ${error.message}
      </div>
    `;
  }

  searchInput?.addEventListener('input', applyFilters);
  categorySelect?.addEventListener('change', applyFilters);
  typeSelect?.addEventListener('change', applyFilters);
  periodSelect?.addEventListener('change', applyFilters);
  sortSelect?.addEventListener('change', applyFilters);
  resetBtn?.addEventListener('click', resetFilters);
});