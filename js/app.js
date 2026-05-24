/** app */
(function() {
'use strict';
window.Lume = window.Lume || {};

Lume.loadData();
Lume.ensureScheduleConfig();
Lume.migrateScheduleStartDate();
Lume.repairSchedulePeptides();

// Check if onboarding done
const onboardingDone = localStorage.getItem('lume_onboarded');
if (onboardingDone) {
  document.getElementById('onboarding').style.display = 'none';
  Lume.initApp();
}

// Load saved metrics into form
window.addEventListener('resize', () => Lume.syncDashUpcomingListHeight());
window.addEventListener('load', () => {
  Lume.bindScheduleLogButtons();
  Lume.loadMetricsForm();
});
})();
