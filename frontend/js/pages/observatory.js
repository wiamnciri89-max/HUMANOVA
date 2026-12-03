import { getStatistics } from '../services/statisticsService.js';

document.addEventListener('DOMContentLoaded', async () => {
  const kpiGrid = document.getElementById('kpi-grid');
  const stats = await getStatistics();

  kpiGrid.innerHTML = stats.kpis.map(kpi => `
    <div style="background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: var(--spacing-md);">
      <p style="font-size: 0.85rem; color: var(--color-text-muted);">${kpi.label}</p>
      <p style="font-size: 2rem; font-weight: 800; color: var(--color-accent); margin: 0.25rem 0;">${kpi.value}</p>
      <p style="font-size: 0.8rem; color: var(--color-text-muted);">${kpi.detail}</p>
    </div>
  `).join('');

  new Chart(document.getElementById('decadeChart'), {
    type: 'bar',
    data: {
      labels: stats.byDecade.map(d => d.label),
      datasets: [
        { label: 'Faits réels', data: stats.byDecade.map(d => d.real), backgroundColor: '#16a34a' },
        { label: 'Projections', data: stats.byDecade.map(d => d.fiction), backgroundColor: '#9333ea' }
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
        backgroundColor: ['#10b981', '#ef4444', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899']
      }]
    },
    options: { responsive: true }
  });
});