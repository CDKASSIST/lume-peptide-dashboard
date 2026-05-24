/** data-transfer */
(function() {
'use strict';
window.Lume = window.Lume || {};

function exportData() {
  const blob = new Blob([JSON.stringify(Lume.appData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'lume-peptide-data-' + Lume.formatDate(new Date()) + '.json';
  a.click(); URL.revokeObjectURL(url);
  Lume.showToast('Data exported! 💾', 'ghkcu');
}

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const imported = JSON.parse(ev.target.result);
      Object.assign(Lume.appData, imported);
      Lume.ensureScheduleConfig();
      Lume.syncScheduleWithLogs();
      Lume.saveData();
      Lume.updateSidebar();
      Lume.renderDashboard();
      Lume.renderHistory();
      Lume.renderInventory();
      Lume.renderCalendar();
      Lume.renderPeptideCards();
      Lume.renderDosingGuide();
      Lume.renderProtocols();
      Lume.updateMetrics();
      Lume.showToast('Data imported successfully! ✨', 'motsc');
    } catch(err) { Lume.showToast('Import failed – invalid file', 'error'); }
  };
  reader.readAsText(file);
}
Lume.exportData = exportData;
Lume.importData = importData;
})();
