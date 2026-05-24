/** storage */
(function() {
'use strict';
window.Lume = window.Lume || {};

// PWA: all app data persists in localStorage (works offline after first load; not synced by service worker)
function saveData() {
  localStorage.setItem('lume_v2', JSON.stringify(Lume.appData));
}
function loadData() {
  const saved = localStorage.getItem('lume_v2');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(Lume.appData, parsed);
      if (!Lume.appData.schedule) Lume.appData.schedule = { ...Lume.DEFAULT_SCHEDULE };
      if (!Lume.appData.scheduledDoses) Lume.appData.scheduledDoses = [];
      Lume.migrateScheduleStartDate();
      Lume.repairSchedulePeptides();
    } catch(e) {}
  }
}

Lume.saveData = saveData;
Lume.loadData = loadData;
})();
