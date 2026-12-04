const DATA_URL = 'data/inventions.json';
// Pour la future intégration backend PHP :
// const API_URL = '../backend/api/inventions.php';

let cachedInventions = null;

/**
 * Charge toutes les inventions depuis le fichier JSON local (avec mise en cache mémoire)
 */
export async function getAllInventions() {
  if (cachedInventions) {
    return cachedInventions;
  }

  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status} lors du chargement des collections.`);
  }

  cachedInventions = await response.json();
  return cachedInventions;
}

/**
 * Récupère une invention par son identifiant (pour invention.html?id=...)
 */
export async function getInventionById(id) {
  const items = await getAllInventions();
  const numericId = Number(id);
  return items.find(item => item.id === numericId) || null;
}

/**
 * Filtre et trie les inventions selon les critères de l'interface
 * @param {Array} items - Liste complète des inventions
 * @param {Object} filters - { query, category, type, period, sort }
 */
export function filterAndSortInventions(items, filters = {}) {
  const {
    query = '',
    category = 'all',
    type = 'all',
    period = 'all',
    sort = 'year-asc'
  } = filters;

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = items.filter(item => {
    // 1. Recherche textuelle (titre, description, catégorie, année)
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      String(item.year).includes(normalizedQuery);

    // 2. Filtre par catégorie
    const matchesCategory = category === 'all' || item.category === category;

    // 3. Filtre par statut éditorial (real / fiction)
    const matchesType = type === 'all' || item.type === type;

    // 4. Filtre par période (2006-2026 vs 2027-2046)
    let matchesPeriod = true;
    if (period === 'past') {
      matchesPeriod = item.year >= 2006 && item.year <= 2026;
    } else if (period === 'future') {
      matchesPeriod = item.year >= 2027 && item.year <= 2046;
    }

    return matchesQuery && matchesCategory && matchesType && matchesPeriod;
  });

  // 5. Tri
  return filtered.sort((a, b) => {
    switch (sort) {
      case 'year-desc':
        return b.year - a.year;
      case 'title-asc':
        return a.title.localeCompare(b.title, 'fr');
      case 'year-asc':
      default:
        return a.year - b.year;
    }
  });
}