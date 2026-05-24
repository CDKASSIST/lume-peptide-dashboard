/** logging */
(function() {
'use strict';
window.Lume = window.Lume || {};

Lume.selectedMood = '';
Lume.selectedSideEffects = [];

function initLogForm() {
  const now = new Date();
  document.getElementById('log-date').value = Lume.formatDate(now);
  document.getElementById('log-time').value = now.toTimeString().slice(0,5);
  document.getElementById('weight-date').value = Lume.formatDate(now);
  document.getElementById('weight-input').value = Lume.getLatestWeight() || Lume.appData.profile.weight;
}

function updateDoseOptions() {
  const p = document.getElementById('log-peptide').value;
  const sel = document.getElementById('log-dose-level');
  sel.innerHTML = '<option value="">Select dose level...</option>';
  if (p && Lume.PEPTIDE_INFO[p]) {
    Lume.PEPTIDE_INFO[p].doses.forEach((d,i) => {
      sel.innerHTML += `<option value="${i}">${d.label}</option>`;
    });
  }
  const unitsEl = document.getElementById('log-units');
  if (unitsEl) unitsEl.value = '';
  document.getElementById('log-mcg').value = '';
}

function setLogVolumeFromUnits(units) {
  const unitsEl = document.getElementById('log-units');
  if (unitsEl && units != null && !isNaN(units)) unitsEl.value = units;
}

function updateDoseFromLevel() {
  const p = document.getElementById('log-peptide').value;
  const lvl = document.getElementById('log-dose-level').value;
  if (p && lvl !== '' && Lume.PEPTIDE_INFO[p]) {
    const d = Lume.PEPTIDE_INFO[p].doses[parseInt(lvl)];
    Lume.setLogVolumeFromUnits(d.units);
    document.getElementById('log-mcg').value = d.mcg >= 1000 ? (d.mcg/1000).toFixed(1) + ' mg' : d.mcg + ' mcg';
  }
}

function calcMcg() {
  const p = document.getElementById('log-peptide').value;
  const units = parseFloat(document.getElementById('log-units').value);
  if (p && !isNaN(units) && Lume.PEPTIDE_INFO[p]) {
    const info = Lume.PEPTIDE_INFO[p];
    const mcgPerUnit = info.concMcgPerMl / Lume.SYRINGE_UNITS_PER_ML;
    const mcg = units * mcgPerUnit;
    document.getElementById('log-mcg').value = mcg >= 1000 ? (mcg/1000).toFixed(2) + ' mg' : mcg.toFixed(0) + ' mcg';
  }
}

function selectMood(mood, el) {
  Lume.selectedMood = mood;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

function toggleSideEffect(el) {
  el.classList.toggle('active');
  if (el.classList.contains('active')) {
    el.style.background = 'rgba(255,79,216,0.12)';
    el.style.borderColor = 'rgba(255,79,216,0.3)';
    el.style.color = '#ff4fd8';
    if (!Lume.selectedSideEffects.includes(el.textContent)) Lume.selectedSideEffects.push(el.textContent.trim());
  } else {
    el.style.background = 'rgba(255,255,255,0.04)';
    el.style.borderColor = 'rgba(255,100,180,0.1)';
    el.style.color = '';
    Lume.selectedSideEffects = Lume.selectedSideEffects.filter(s => s !== el.textContent.trim());
  }
}

function saveLog() {
  const peptide = document.getElementById('log-peptide').value;
  const units = parseFloat(document.getElementById('log-units').value);
  if (!peptide) { Lume.showToast('Please select a peptide', 'error'); return; }
  if (isNaN(units) || units <= 0) { Lume.showToast('Please enter volume (units)', 'error'); return; }
  const ml = Lume.unitsToMl(units);

  const scheduleSlot = Lume.pendingScheduleLog?.timeSlot || null;
  const log = {
    id: Date.now(),
    date: document.getElementById('log-date').value,
    time: document.getElementById('log-time').value,
    peptide,
    scheduleTimeSlot: scheduleSlot,
    volumeMl: ml,
    units: units,
    mcg: document.getElementById('log-mcg').value,
    site: document.getElementById('log-site').value,
    notes: document.getElementById('log-notes').value,
    mood: Lume.selectedMood,
    energy: parseInt(document.getElementById('log-energy').value),
    sleep: parseFloat(document.getElementById('log-sleep').value),
    water: parseInt(document.getElementById('log-water').value),
    appetite: parseInt(document.getElementById('log-appetite').value),
    sideEffects: [...selectedSideEffects],
  };

  Lume.appData.logs.push(log);
  if (Lume.pendingScheduleLog?.timeSlot) {
    Lume.markScheduleComplete(log.date, peptide, log.time, Lume.pendingScheduleLog.timeSlot);
  }
  Lume.syncScheduleWithLogs();

  // Update inventory
  const info = Lume.PEPTIDE_INFO[peptide];
  if (info) {
    const mgUsed = (log.units * (info.concMcgPerMl / 100)) / 1000;
    Lume.appData.inventory[peptide].usedMg = (Lume.appData.inventory[peptide].usedMg || 0) + mgUsed;
  }

  Lume.saveData();
  Lume.pendingScheduleLog = null;

  // Reset form partially
  document.getElementById('log-notes').value = '';
  Lume.selectedMood = '';
  Lume.selectedSideEffects = [];
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.side-tag').forEach(b => {
    b.classList.remove('active');
    b.style.background = ''; b.style.borderColor = ''; b.style.color = '';
  });

  Lume.updateSidebar();
  Lume.renderDashboard();

  const streak = Lume.calcStreak();
  if (streak > 0 && streak % 7 === 0) {
    setTimeout(() => Lume.confetti(), 400);
  }

  Lume.showLogInspiration(peptide);
}
Lume.initLogForm = initLogForm;
Lume.updateDoseOptions = updateDoseOptions;
Lume.setLogVolumeFromUnits = setLogVolumeFromUnits;
Lume.updateDoseFromLevel = updateDoseFromLevel;
Lume.calcMcg = calcMcg;
Lume.selectMood = selectMood;
Lume.toggleSideEffect = toggleSideEffect;
Lume.saveLog = saveLog;
})();
