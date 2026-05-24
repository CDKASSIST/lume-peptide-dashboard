/** charts */
(function() {
'use strict';
window.Lume = window.Lume || {};

function renderProgressCharts() {
  Lume.renderWeightChart();
  Lume.renderInjectionChart();
  Lume.renderMoodChart();
  Lume.renderWellbeingChart();
  Lume.renderTimelineChart();
}

function renderWeightChart() {
  Lume.destroyChart('weight-chart');
  const ctx = document.getElementById('weight-chart');
  if (!ctx) return;
  const data = Lume.getWeightData(30);
  Lume.chartInstances['weight-chart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [{
        label: 'Weight (kg)',
        data: data.values,
        borderColor: '#ff4fd8',
        backgroundColor: 'rgba(255,79,216,0.1)',
        borderWidth: 2.5,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#ff4fd8',
        pointRadius: 5,
      }]
    },
    options: Lume.chartOptions('Weight (kg)')
  });
}

function renderInjectionChart() {
  Lume.destroyChart('injection-chart');
  const ctx = document.getElementById('injection-chart');
  if (!ctx) return;
  const weeks = Lume.getLast8Weeks();
  Lume.chartInstances['injection-chart'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: weeks.labels,
      datasets: [
        { label: 'MOTS-C', data: weeks.motsc, backgroundColor: 'rgba(255,79,216,0.7)', borderRadius: 4 },
        { label: 'GHK-CU', data: weeks.ghkcu, backgroundColor: 'rgba(255,143,184,0.7)', borderRadius: 4 },
        { label: 'CJC+Ipa', data: weeks.cjc, backgroundColor: 'rgba(214,51,255,0.7)', borderRadius: 4 },
        { label: 'Reta', data: weeks.reta, backgroundColor: 'rgba(255,20,147,0.7)', borderRadius: 4 },
      ]
    },
    options: { ...chartOptions(), plugins: { legend: { labels: { color: '#9985a8', boxWidth: 12 } } } }
  });
}

function renderMoodChart() {
  Lume.destroyChart('mood-chart');
  const ctx = document.getElementById('mood-chart');
  if (!ctx) return;
  const data = Lume.getMoodData(14);
  Lume.chartInstances['mood-chart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [{
        label: 'Mood Score',
        data: data.values,
        borderColor: '#d633ff',
        backgroundColor: 'rgba(214,51,255,0.08)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#d633ff',
        pointRadius: 4,
      }]
    },
    options: { ...chartOptions('Mood'), scales: { y: { min: 0, max: 6, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8' } }, x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8' } } } }
  });
}

function renderWellbeingChart() {
  Lume.destroyChart('wellbeing-chart');
  const ctx = document.getElementById('wellbeing-chart');
  if (!ctx) return;
  const data = Lume.getWellbeingData(14);
  Lume.chartInstances['wellbeing-chart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [
        { label: 'Energy', data: data.energy, borderColor: '#ff4fd8', borderWidth: 2, tension: 0.4, pointRadius: 3, fill: false },
        { label: 'Sleep (h)', data: data.sleep, borderColor: '#ff8fb8', borderWidth: 2, tension: 0.4, pointRadius: 3, fill: false },
      ]
    },
    options: { ...chartOptions(), plugins: { legend: { labels: { color: '#9985a8', boxWidth: 12 } } } }
  });
}

function renderTimelineChart() {
  Lume.destroyChart('timeline-chart');
  const ctx = document.getElementById('timeline-chart');
  if (!ctx) return;
  const days = Lume.getLast30Days();
  Lume.chartInstances['timeline-chart'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: days.labels,
      datasets: [{
        label: 'Injections',
        data: days.counts,
        backgroundColor: days.counts.map(c => c > 0 ? 'rgba(255,79,216,0.7)' : 'rgba(255,255,255,0.04)'),
        borderRadius: 4,
        barThickness: 10,
      }]
    },
    options: { ...chartOptions('Injections'), scales: { y: { min: 0, ticks: { stepSize: 1, color: '#9985a8' }, grid: { color: 'rgba(255,255,255,0.04)' } }, x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8', maxRotation: 45 } } } }
  });
}

function chartOptions(label = '') {
  return {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(20,20,28,0.95)', titleColor: '#ff4fd8', bodyColor: '#f0e8f5', borderColor: 'rgba(255,100,180,0.2)', borderWidth: 1 } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8', font: { size: 10 } } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8', font: { size: 10 } }, beginAtZero: false }
    }
  };
}

function destroyChart(id) {
  if (Lume.chartInstances[id]) { Lume.chartInstances[id].destroy(); delete Lume.chartInstances[id]; }
}
Lume.renderProgressCharts = renderProgressCharts;
Lume.renderWeightChart = renderWeightChart;
Lume.renderInjectionChart = renderInjectionChart;
Lume.renderMoodChart = renderMoodChart;
Lume.renderWellbeingChart = renderWellbeingChart;
Lume.renderTimelineChart = renderTimelineChart;
Lume.chartOptions = chartOptions;
Lume.destroyChart = destroyChart;
})();
