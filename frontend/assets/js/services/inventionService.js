import { fetchWithFallback } from './api.js?v=3';

let cachedInventions = null;

const DOMAIN_STYLES = {
  'Santé': {
    photo: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    c1: '#E63946',
    c2: '#1e1b4b',
    icon: '✚'
  },
  'Énergie': {
    photo: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    c1: '#F4A261',
    c2: '#1e293b',
    icon: '⚡'
  },
  'Numérique': {
    photo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    c1: '#457B9D',
    c2: '#0f172a',
    icon: '◈'
  },
  'Espace': {
    photo: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
    c1: '#6A4C93',
    c2: '#090d16',
    icon: '✦'
  },
  'Environnement': {
    photo: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    c1: '#2A9D8F',
    c2: '#064e3b',
    icon: '❋'
  },
  'Sciences et technologies': {
    photo: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
    c1: '#06b6d4',
    c2: '#164e63',
    icon: '⚛'
  },
  'Société et humanité': {
    photo: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    c1: '#f97316',
    c2: '#431407',
    icon: '❖'
  },
  'Hasard': {
    photo: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80',
    c1: '#ff2a85',
    c2: '#4c0519',
    icon: '✧'
  }
};

const PHOTO_BY_ID = {
  16: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
  17: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  18: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
  19: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=800&q=80',
  20: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
  21: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
  22: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
  23: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
  24: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
  25: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80',
  26: 'https://images.unsplash.com/photo-1581093458791-9d42e3c7e117?auto=format&fit=crop&w=800&q=80',
  27: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
  28: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80',
  29: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
  30: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80'
};

export function createOfflineSvg(category, year) {
  const st = DOMAIN_STYLES[category] || { c1: '#7be3f6', c2: '#1c1e2b', icon: '◈' };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${st.c1}" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="${st.c2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="320" fill="url(#g)"/>
    <circle cx="490" cy="85" r="95" fill="#ffffff" fill-opacity="0.1"/>
    <text x="490" y="102" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="54" opacity="0.75">${st.icon}</text>
    <text x="28" y="248" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="bold" opacity="0.9">${(category || 'HUMANOVA').toUpperCase()}</text>
    <text x="28" y="284" fill="#ffffff" font-family="sans-serif" font-size="32" font-weight="800">HORIZON ${year}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function resolveImage(id, category, rawImg) {
  if (rawImg && typeof rawImg === 'string' && rawImg.trim() !== '') {
    return rawImg;
  }
  if (PHOTO_BY_ID[id]) {
    return PHOTO_BY_ID[id];
  }
  if (DOMAIN_STYLES[category]?.photo) {
    return DOMAIN_STYLES[category].photo;
  }
  return createOfflineSvg(category, '2026–2046');
}

function normalizeInnovation(raw) {
  const id = Number(raw.id_innovation ?? raw.id);
  const year = Number(raw.annee ?? raw.year ?? 2030);
  const category = raw.nom_domaine || raw.categorie || raw.category || 'Sciences et technologies';
  const rawImg = raw.image_principale || raw.image;
  const fallbackSvg = createOfflineSvg(category, year);

  if (raw.title && raw.year) {
    return {
      ...raw,
      id,
      category,
      image: resolveImage(id, category, rawImg),
      fallbackImage: fallbackSvg
    };
  }

  const isReal = raw.type_innovation === 'reelle' || raw.type === 'reelle' || raw.type === 'real';

  return {
    id,
    title: raw.titre,
    year,
    category,
    roomName: raw.nom_salle || '',
    roomId: Number(raw.id_salle || 0),
    description: raw.description || '',
    need: raw.besoin || '',
    importance: Number(raw.importance || 3),
    type: isReal ? 'real' : 'fiction',
    image: resolveImage(id, category, rawImg),
    fallbackImage: fallbackSvg,
    sources: Array.isArray(raw.sources) ? raw.sources : []
  };
}

export async function getAllInventions() {
  if (cachedInventions) {
    return cachedInventions;
  }
  const { data } = await fetchWithFallback('inventions.php', 'data/inventions.json?v=3');
  const list = Array.isArray(data) ? data : (data.innovations || data.data || []);
  cachedInventions = list.map(normalizeInnovation);
  return cachedInventions;
}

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
    // Repli automatique sur getAllInventions()
  }
  const items = await getAllInventions();
  return items.find(item => item.id === Number(id)) || null;
}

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