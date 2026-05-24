/** state */
(function() {
'use strict';
window.Lume = window.Lume || {};

Lume.appData = {
  profile: { name: 'My Wellness Journey', age: 28, height: 166, weight: 65, goal: 'Body Recomposition' },
  logs: [],
  weightLog: [],
  inventory: {
    motsc: { usedMg: 0, reconDate: null },
    ghkcu: { usedMg: 0, reconDate: null },
    cjc: { usedMg: 0, reconDate: null },
    reta: { usedMg: 0, reconDate: null }
  },
  protocols: [],
  metrics: {},
  schedule: { ...Lume.DEFAULT_SCHEDULE },
  scheduledDoses: [],
};

Lume.calCurrentDate = new Date();
Lume.dashScheduleMonth = new Date();
Lume.selectedCalDay = null;
Lume.selectedDashScheduleDay = null;
Lume.pendingScheduleLog = null;
Lume.chartInstances = {};

})();
