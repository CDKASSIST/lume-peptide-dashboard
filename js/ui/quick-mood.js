/** quick-mood */
(function() {
'use strict';
window.Lume = window.Lume || {};

function quickMood(mood) {
  const today = Lume.formatDate(new Date());
  // Find today's last log and update, or create a mood-only entry
  const lastToday = Lume.appData.logs.filter(l => l.date === today).pop();
  if (lastToday) {
    lastToday.mood = mood;
    Lume.saveData();
  }
  Lume.showToast('Mood noted: ' + mood, 'motsc');
}
Lume.quickMood = quickMood;
})();
