import { getStatistics } from '../services/statisticsService.js';

document.addEventListener('DOMContentLoaded', async () => {
  const kpiGrid = document.getElementById('kpi-grid');
  const stats = await getStatistics();

  kpiGrid.innerHTML = stats.kpis.map(kpi => `
    <article style="border-radius: var(--radius-md); padding: var(--spacing-md);">
      <p style="font-size: 0.85rem; color: var(--color-text-muted);">${kpi.label}</p>
      <p style="font-size: 2rem; font-weight: 800; color: var(--color-accent); margin: 0.25rem 0;">${kpi.value}</p>
      <p style="font-size: 0.8rem; color: var(--color-text-muted);">${kpi.detail}</p>
    </article>
  `).join('');

  Chart.defaults.color = '#e2e8f0';
  Chart.defaults.borderColor = 'rgba(255,255,255,0.12)';

  new Chart(document.getElementById('decadeChart'), {
    type: 'bar',
    data: {
      labels: stats.byDecade.map(d => d.label),
      datasets: [
        { label: 'Bases 2026', data: stats.byDecade.map(d => d.real), backgroundColor: '#7be3f6' },
        { label: 'Projections 2026–2046', data: stats.byDecade.map(d => d.fiction), backgroundColor: '#c4b5fd' }
      ]
    },
    options: { responsive: true, scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } } }
  });

  new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut',
    data: {
      labels: stats.byCategory.map(c => c.category),
      datasets: [{
        data: stats.byCategory.map(c => c.count),
        backgroundColor: ['#7be3f6', '#E63946', '#F4A261', '#6A4C93', '#2A9D8F', '#06b6d4', '#f97316', '#ff2a85']
      }]
    },
    options: { responsive: true }
  });
});