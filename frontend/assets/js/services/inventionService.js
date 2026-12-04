import { fetchWithFallback } from './api.js';

let cachedInventions = null;

// Banque de photos libres de droits (Unsplash) par identifiant d'invention et par domaine
const IMAGE_BY_ID = {
  16: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80', // Euro numérique
  17: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80', // Réseau 6G
  18: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80', // Voiture batterie solide
  19: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=80', // Lunettes AR
  20: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=900&q=80', // Taxis volants
  21: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80', // Ordinateur quantique
  22: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80', // Robot humanoïde
  23: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80', // Thérapies CRISPR
  24: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80', // Viande cultivée
  25: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80', // Implant cérébral
  26: 'https://images.unsplash.com/photo-1581093458791-9d42e3c7e117?auto=format&fit=crop&w=900&q=80', // Organe imprimé 3D
  27: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80', // Centrale à fusion
  28: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80', // Exoplanète
  29: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=900&q=80', // Humains sur Mars
  30: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80'  // IA Générale
};

const IMAGE_BY_CATEGORY = {
  'Santé': 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80',
  'Énergie': 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
  'Numérique': 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
  'Espace': 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=900&q=80',
  'Environnement': 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80',
  'Sciences et technologies': 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80',
  'Société et humanité': 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80',
  'Hasard': 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=900&q=80'
};

function resolveImage(id, category, rawImg) {
  if (rawImg && rawImg.trim() !== '') {
    return rawImg;
  }
  return IMAGE_BY_ID[id] || IMAGE_BY_CATEGORY[category] || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80';
}

function normalizeInnovation(raw) {
  const id = Number(raw.id_innovation ?? raw.id);
  const year = Number(raw.annee ?? raw.year ?? 2030);
  const category = raw.nom_domaine || raw.categorie || raw.category || 'Sciences et technologies';
  const rawImg = raw.image_principale || raw.image;

  if (raw.title && raw.year) {
    return {
      ...raw,
      id,
      image: resolveImage(id, category, rawImg)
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
    sources: Array.isArray(raw.sources) ? raw.sources : []
  };
}

export async function getAllInventions() {
  if (cachedInventions) {
    return cachedInventions;
  }
  const { data } = await fetchWithFallback('inventions.php', 'data/inventions.json');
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