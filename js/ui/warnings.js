/** warnings */
(function() {
'use strict';
window.Lume = window.Lume || {};

function showMissedWarnings() {
  const missed = Lume.getMissedDays();
  if (missed === 0) { Lume.showToast('✅ Great job! No missed days this week!', 'motsc'); }
  else { Lume.showToast(`⚠️ You missed ${missed} day(s) this week. Keep going! 💪`, 'reta'); }
}
Lume.showMissedWarnings = showMissedWarnings;
})();
