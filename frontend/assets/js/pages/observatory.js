import { getAllInventions } from '../services/inventionService.js?v=3';

document.addEventListener('DOMContentLoaded', async () => {
  const kpiGrid = document.getElementById('kpi-grid');
  const items = await getAllInventions();

  const total = items.length || 1;
  const realCount = items.filter(i => i.type === 'real').length;
  const fictionCount = items.filter(i => i.type !== 'real').length;

  // Calcul des tranches de 5 ans (2026 -> 2046)
  const periods = [
    { label: '2026–2030', min: 2026, max: 2030 },
    { label: '2031–2035', min: 2031, max: 2035 },
    { label: '2036–2040', min: 2036, max: 2040 },
    { label: '2041–2046', min: 2041, max: 2046 }
  ];

  const byPeriod = periods.map(p => ({
    label: p.label,
    real: items.filter(i => i.year >= p.min && i.year <= p.max && i.type === 'real').length,
    fiction: items.filter(i => i.year >= p.min && i.year <= p.max && i.type !== 'real').length
  }));

  // Calcul par domaine thématique
  const catMap = {};
  items.forEach(i => {
    catMap[i.category] = (catMap[i.category] || 0) + 1;
  });

  const sortedCategories = Object.entries(catMap)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  const topDomain = sortedCategories[0]?.category || 'Sciences et technologies';

  // 1. Affichage des 4 KPI
  const kpis = [
    { label: 'Innovations exposées', value: String(items.length), detail: 'Horizon 2026–2046' },
    { label: 'Domaines représentés', value: String(sortedCategories.length), detail: `Dominant : ${topDomain}` },
    { label: 'Scénarios prospectifs', value: `${Math.round((fictionCount / total) * 100)}%`, detail: `${fictionCount} projections (2027–2046)` },
    { label: 'Galeries thématiques', value: '7', detail: 'Accessibles en 360° et Plan 3D' }
  ];

  kpiGrid.innerHTML = kpis.map(kpi => `
    <article style="border-radius: var(--radius-md); padding: var(--spacing-md);">
      <p style="font-size: 0.85rem; color: var(--color-text-muted);">${kpi.label}</p>
      <p style="font-size: 2rem; font-weight: 800; color: var(--color-accent); margin: 0.25rem 0;">${kpi.value}</p>
      <p style="font-size: 0.8rem; color: var(--color-text-muted);">${kpi.detail}</p>
    </article>
  `).join('');

  // Configuration globale Chart.js
  Chart.defaults.color = '#e2e8f0';
  Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.12)';
  Chart.defaults.font.family = 'system-ui, -apple-system, sans-serif';

  // 2. Graphique en barres empilées par période (2026–2046)
  new Chart(document.getElementById('decadeChart'), {
    type: 'bar',
    data: {
      labels: byPeriod.map(d => d.label),
      datasets: [
        {
          label: 'Bases réelles (2026)',
          data: byPeriod.map(d => d.real),
          backgroundColor: '#7be3f6',
          borderRadius: 6
        },
        {
          label: 'Projections (2026–2046)',
          data: byPeriod.map(d => d.fiction),
          backgroundColor: '#a855f7',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { usePointStyle: true, padding: 16 } },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          padding: 12,
          cornerRadius: 8
        }
      },
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });

  // 3. Graphique en anneau par domaine thématique
  new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut',
    data: {
      labels: sortedCategories.map(c => c.category),
      datasets: [{
        data: sortedCategories.map(c => c.count),
        backgroundColor: [
          '#7be3f6',
          '#a855f7',
          '#ff2a85',
          '#2A9D8F',
          '#F4A261',
          '#457B9D',
          '#E63946',
          '#eab308'
        ],
        borderColor: 'rgba(15, 23, 42, 0.8)',
        borderWidth: 2,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { usePointStyle: true, padding: 14, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              const val = ctx.parsed;
              const pct = Math.round((val / total) * 100);
              return ` ${ctx.label} : ${val} innovation${val > 1 ? 's' : ''} (${pct}%)`;
            }
          }
        }
      }
    }
  });
});