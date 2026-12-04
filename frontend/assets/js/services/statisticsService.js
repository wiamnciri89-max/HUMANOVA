import { fetchJson } from './api.js';
import { getAllInventions } from './inventionService.js?v=3';

export async function getRooms() {
  const rooms = await fetchJson('data/rooms.json');
  // « theme » est utilisé par museum.html et le plan : on le déduit de la catégorie
  return rooms.map(room => ({ ...room, theme: room.theme || room.category }));
}

export async function getStatistics() {
  const items = await getAllInventions();
  const realCount = items.filter(i => i.type === 'real').length;
  const fictionCount = items.filter(i => i.type === 'fiction').length;
  const total = items.length || 1;

  const periods = [
    { label: '2026–2030', min: 2026, max: 2030 },
    { label: '2031–2035', min: 2031, max: 2035 },
    { label: '2036–2040', min: 2036, max: 2040 },
    { label: '2041–2046', min: 2041, max: 2046 }
  ];

  const byDecade = periods.map(p => ({
    label: p.label,
    real: items.filter(i => i.year >= p.min && i.year <= p.max && i.type === 'real').length,
    fiction: items.filter(i => i.year >= p.min && i.year <= p.max && i.type === 'fiction').length
  }));

  const catMap = {};
  items.forEach(i => {
    catMap[i.category] = (catMap[i.category] || 0) + 1;
  });

  const byCategory = Object.entries(catMap).map(([category, count]) => ({
    category,
    count
  }));

  return {
    kpis: [
      { label: 'Innovations exposées', value: String(items.length), detail: 'Horizon 2026–2046' },
      { label: 'Bases scientifiques', value: `${realCount}`, detail: 'Jalons technologiques 2026' },
      { label: 'Scénarios prospectifs', value: `${Math.round((fictionCount / total) * 100)}%`, detail: `${fictionCount} projections (2027–2046)` },
      { label: 'Salles thématiques', value: '7', detail: 'Accessibles en 2D et 3D' }
    ],
    byDecade,
    byCategory
  };
}

export async function getQuizQuestions() {
  return fetchJson('data/quiz.json');
}