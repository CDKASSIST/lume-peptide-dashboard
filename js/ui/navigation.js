/** navigation */
(function() {
'use strict';
window.Lume = window.Lume || {};

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const mobPageMap = { dashboard: 'dashboard', log: 'log', calendar: 'calendar', progress: 'progress', 'dosing-guide': 'dosing-guide' };
  document.querySelectorAll('.mob-nav-item').forEach(n => {
    const icon = n.querySelector('i');
    const label = n.querySelector('span');
    const isActive = n.getAttribute('onclick') && n.getAttribute('onclick').includes("'" + (mobPageMap[id] || id) + "'");
    if (icon) icon.style.color = isActive ? '#ff4fd8' : 'var(--muted)';
    if (label) {
      label.style.color = isActive ? '#ff4fd8' : 'var(--muted)';
      label.style.fontWeight = isActive ? '600' : '';
    }
  });
  const pg = document.getElementById('page-' + id);
  if (pg) pg.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.getAttribute('onclick') && n.getAttribute('onclick').includes("'"+id+"'")) n.classList.add('active');
  });
  // Re-render charts on progress page
  if (id === 'progress') { setTimeout(Lume.renderProgressCharts, 100); }
  if (id === 'dashboard') { setTimeout(() => { Lume.renderDashboard(); Lume.renderDashWeightChart(); }, 50); }
  if (id === 'calendar') { Lume.renderCalendar(); }
  if (id === 'history') { Lume.renderHistory(); }
  if (id === 'inventory') { Lume.renderInventory(); }
  if (id === 'dosing-guide') { Lume.renderDosingGuide(); }
  if (id === 'metrics') { Lume.loadMetricsForm(); }
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('main-content').classList.toggle('expanded');
}
Lume.showPage = showPage;
Lume.toggleSidebar = toggleSidebar;
})();
