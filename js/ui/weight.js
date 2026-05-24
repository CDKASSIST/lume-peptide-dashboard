/** weight */
(function() {
'use strict';
window.Lume = window.Lume || {};

function logWeight() {
  const val = parseFloat(document.getElementById('weight-input').value);
  const date = document.getElementById('weight-date').value;
  if (isNaN(val) || !date) { Lume.showToast('Please enter weight and date', 'error'); return; }
  Lume.appData.weightLog.push({ date, value: val });
  Lume.appData.weightLog.sort((a,b) => a.date.localeCompare(b.date));
  Lume.appData.profile.weight = val;
  Lume.saveData();
  Lume.renderProgressCharts();
  Lume.updateSidebar();
  Lume.renderDashboard();
  Lume.showToast('⚖️ Weight logged: ' + val + ' kg', 'motsc');
  const target = 60; // example target
  if (Math.abs(val - target) < 0.5) { setTimeout(Lume.confetti, 300); Lume.showToast('🎉 Goal weight reached!', 'reta'); }
}
Lume.logWeight = logWeight;
})();
