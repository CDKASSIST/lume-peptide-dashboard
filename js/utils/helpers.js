/** helpers */
(function() {
'use strict';
window.Lume = window.Lume || {};

function formatDate(d) {
  return d.toISOString().split('T')[0];
}

function getLastLog() {
  return Lume.appData.logs.length ? Lume.appData.logs[Lume.appData.logs.length - 1] : null;
}

function getLatestWeight() {
  if (Lume.appData.weightLog.length) return Lume.appData.weightLog[Lume.appData.weightLog.length-1].value;
  return Lume.appData.profile.weight;
}

function getWeekWeightChange() {
  if (Lume.appData.weightLog.length < 2) return 0;
  const recent = Lume.appData.weightLog.slice(-2);
  return recent[1].value - recent[0].value;
}

function getWeeklyInjCount() {
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  return Lume.appData.logs.filter(l => new Date(l.date) >= weekAgo).length;
}

function getWeeklyInjByPeptide(p) {
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  return Lume.appData.logs.filter(l => l.peptide === p && new Date(l.date) >= weekAgo).length;
}

function calcStreak() {
  if (!Lume.appData.logs.length) return 0;
  const today = Lume.formatDate(new Date());
  const dates = [...new Set(Lume.appData.logs.map(l => l.date))].sort().reverse();
  if (dates[0] !== today && dates[0] !== Lume.formatDate(new Date(Date.now() - 86400000))) return 0;
  let streak = 1;
  for (let i = 1; i < dates.length; i++) {
    const d1 = new Date(dates[i-1]);
    const d2 = new Date(dates[i]);
    const diff = (d1 - d2) / 86400000;
    if (diff === 1) streak++;
    else break;
  }
  return streak;
}

function calcWeeklyAdherence() {
  const target = 5; // target injections/week
  const actual = Lume.getWeeklyInjCount();
  return Math.min(100, Math.round((actual / target) * 100));
}

function getMissedDays() {
  const today = new Date();
  const weekAgo = new Date(today); weekAgo.setDate(weekAgo.getDate() - 7);
  let missed = 0;
  for (let d = new Date(weekAgo); d < today; d.setDate(d.getDate()+1)) {
    const dateStr = Lume.formatDate(d);
    if (!Lume.appData.logs.some(l => l.date === dateStr)) missed++;
  }
  return missed;
}

function getWeightData(days) {
  const start = new Date(); start.setDate(start.getDate() - days);
  const filtered = Lume.appData.weightLog.filter(w => new Date(w.date) >= start);
  // Fill with mock data if empty
  if (!filtered.length) {
    const mockDates = [], mockVals = [];
    for (let i = days; i >= 0; i -= 3) {
      const d = new Date(); d.setDate(d.getDate() - i);
      mockDates.push(d.toLocaleDateString('en-US',{month:'short',day:'numeric'}));
      mockVals.push(+(Lume.appData.profile.weight + (Math.random()-0.5)).toFixed(1));
    }
    return { labels: mockDates, values: mockVals };
  }
  return {
    labels: filtered.map(w => new Date(w.date).toLocaleDateString('en-US',{month:'short',day:'numeric'})),
    values: filtered.map(w => w.value)
  };
}

function getLast8Weeks() {
  const labels = [], motsc = [], ghkcu = [], cjc = [], reta = [];
  for (let w = 7; w >= 0; w--) {
    const start = new Date(); start.setDate(start.getDate() - w*7);
    const end = new Date(start); end.setDate(end.getDate() + 7);
    labels.push('W-' + w);
    ['motsc','ghkcu','cjc','reta'].forEach(p => {
      const count = Lume.appData.logs.filter(l => l.peptide === p && new Date(l.date) >= start && new Date(l.date) < end).length;
      ({ motsc, ghkcu, cjc, reta }[p]).push(count);
    });
  }
  return { labels, motsc, ghkcu, cjc, reta };
}

function getMoodData(days) {
  const labels = [], values = [];
  for (let i = days; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = Lume.formatDate(d);
    const log = Lume.appData.logs.filter(l => l.date === ds && l.mood).pop();
    labels.push(d.toLocaleDateString('en-US',{month:'short',day:'numeric'}));
    values.push(log ? (Lume.MOOD_MAP[log.mood] || null) : null);
  }
  return { labels, values };
}

function getWellbeingData(days) {
  const labels = [], energy = [], sleep = [];
  for (let i = days; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = Lume.formatDate(d);
    const logs = Lume.appData.logs.filter(l => l.date === ds);
    labels.push(d.toLocaleDateString('en-US',{month:'short',day:'numeric'}));
    const avgE = logs.length ? logs.reduce((s,l) => s + (l.energy||0), 0)/logs.length : null;
    const avgS = logs.length ? logs.reduce((s,l) => s + (l.sleep||0), 0)/logs.length : null;
    energy.push(avgE ? +avgE.toFixed(1) : null);
    sleep.push(avgS ? +avgS.toFixed(1) : null);
  }
  return { labels, energy, sleep };
}

function getLast30Days() {
  const labels = [], counts = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = Lume.formatDate(d);
    labels.push(d.getDate() + '/' + (d.getMonth()+1));
    counts.push(Lume.appData.logs.filter(l => l.date === ds).length);
  }
  return { labels, counts };
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? parseInt(result[1],16) + ',' + parseInt(result[2],16) + ',' + parseInt(result[3],16) : '255,79,216';
}
Lume.formatDate = formatDate;
Lume.getLastLog = getLastLog;
Lume.getLatestWeight = getLatestWeight;
Lume.getWeekWeightChange = getWeekWeightChange;
Lume.getWeeklyInjCount = getWeeklyInjCount;
Lume.getWeeklyInjByPeptide = getWeeklyInjByPeptide;
Lume.calcStreak = calcStreak;
Lume.calcWeeklyAdherence = calcWeeklyAdherence;
Lume.getMissedDays = getMissedDays;
Lume.getWeightData = getWeightData;
Lume.getLast8Weeks = getLast8Weeks;
Lume.getMoodData = getMoodData;
Lume.getWellbeingData = getWellbeingData;
Lume.getLast30Days = getLast30Days;
Lume.hexToRgb = hexToRgb;
})();
