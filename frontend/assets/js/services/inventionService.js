import { fetchWithFallback } from './api.js';

let cachedInventions = null;

/**
 * Génère une vignette SVG thématique si aucune image physique n'est renseignée en BDD
 */
function getFallbackImage(category, year) {
  const palettes = {
    'Santé': ['#E63946', '#1e1b4b'],
    'Énergie': ['#F4A261', '#1e293b'],
    'Numérique': ['#457B9D', '#0f172a'],
    'Espace': ['#6A4C93', '#090d16'],
    'Environnement': ['#2A9D8F', '#064e3b'],
    'Sciences et technologies': ['#06b6d4', '#164e63'],
    'Société et humanité': ['#f97316', '#431407'],
    'Hasard': ['#ff2a85', '#4c0519']
  };
  const [c1, c2] = palettes[category] || ['#7be3f6', '#1c1e2b'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="320" fill="url(#g)"/>
    <circle cx="480" cy="70" r="90" fill="#ffffff" fill-opacity="0.08"/>
    <text x="32" y="250" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="bold" opacity="0.85">${category.toUpperCase()}</text>
    <text x="32" y="285" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="800">HORIZON ${year}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Normalise une ligne renvoyée par PHP/MySQL (ou JSON local) vers un format unique pour le frontend
 */
function normalizeInnovation(raw) {
  const year = Number(raw.annee ?? raw.year ?? 2030);
  const category = raw.nom_domaine || raw.categorie || raw.category || 'Sciences et technologies';
  const rawImg = raw.image_principale || raw.image;

  // Déjà au format frontend (JSON local)
  if (raw.title && raw.year) {
    return {
      ...raw,
      image: rawImg || getFallbackImage(category, year)
    };
  }

  const isReal = raw.type_innovation === 'reelle' || raw.type === 'reelle' || raw.type === 'real';

  return {
    id: Number(raw.id_innovation ?? raw.id),
    title: raw.titre,
    year,
    category,
    roomName: raw.nom_salle || '',
    roomId: Number(raw.id_salle || 0),
    description: raw.description || '',
    need: raw.besoin || '',
    importance: Number(raw.importance || 3),
    type: isReal ? 'real' : 'fiction',
    image: rawImg || getFallbackImage(category, year),
    sources: Array.isArray(raw.sources) ? raw.sources : []
  };
}

/**
 * Charge toutes les inventions depuis backend/api/inventions.php (avec repli JSON local)
 */
export async function getAllInventions() {
  if (cachedInventions) {
    return cachedInventions;
  }

  const { data } = await fetchWithFallback('inventions.php', 'data/inventions.json');
  const list = Array.isArray(data) ? data : (data.innovations || data.data || []);
  cachedInventions = list.map(normalizeInnovation);
  return cachedInventions;
}

/**
 * Récupère une fiche détaillée depuis backend/api/invention.php?id=...
 */
export async function getInventionById(id) {
  try {
    const response = await fetch(`../backend/api/invention.php?id=${encodeURIComponent(id)}`);
    if (response.ok) {
      const raw = await response.json();
      if (raw && !raw.error) {
        return normalizeInnovation(raw);
      }
    }
  } catch (e) {
    // Repli sur la liste complète si invention.php échoue
  }

  const items = await getAllInventions();
  return items.find(item => item.id === Number(id)) || null;
}

/**
 * Filtre et trie les inventions côté client sur l'horizon 2026–2046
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
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      (item.need && item.need.toLowerCase().includes(normalizedQuery)) ||
      String(item.year).includes(normalizedQuery);

    const matchesCategory = category === 'all' || item.category === category;
    const matchesType = type === 'all' || item.type === type;

    let matchesPeriod = true;
    if (period === 'decade-1') {
      matchesPeriod = item.year >= 2026 && item.year <= 2035;
    } else if (period === 'decade-2') {
      matchesPeriod = item.year >= 2036 && item.year <= 2046;
    }

    return matchesQuery && matchesCategory && matchesType && matchesPeriod;
  });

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