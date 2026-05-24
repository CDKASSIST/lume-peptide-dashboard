/** metrics */
(function() {
'use strict';
window.Lume = window.Lume || {};

function updateMetrics() {
  const { weight, height, age } = Lume.appData.profile;
  const bmi = weight / ((height/100) ** 2);
  const el = id => document.getElementById(id);
  if (el('m-bmi')) el('m-bmi').textContent = bmi.toFixed(1);
  if (el('m-bmi-bar')) el('m-bmi-bar').style.width = Math.min(100, (bmi/40)*100) + '%';
  if (el('m-height')) el('m-height').textContent = height + ' cm';
  if (el('m-weight')) el('m-weight').textContent = weight + ' kg';
  if (el('m-age')) el('m-age').textContent = age + ' y';
  // Harris-Benedict TDEE (female, light activity)
  const bmr = 655 + (9.563 * weight) + (1.850 * height) - (4.676 * age);
  const tdee = Math.round(bmr * 1.375);
  if (el('m-tdee')) el('m-tdee').textContent = tdee + ' kcal/day';
}

function saveMetrics() {
  Lume.appData.metrics = {
    waist: parseFloat(document.getElementById('met-waist').value) || null,
    hips: parseFloat(document.getElementById('met-hips').value) || null,
    chest: parseFloat(document.getElementById('met-chest').value) || null,
    bf: parseFloat(document.getElementById('met-bf').value) || null,
  };
  Lume.saveData();
  Lume.updateWHR();
  Lume.showToast('Measurements saved!', 'ghkcu');
}

Lume.metricsInputsBound = false;

function bindMetricsInputs() {
  if (Lume.metricsInputsBound) return;
  ['met-waist', 'met-hips'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', updateWHR);
    el.addEventListener('change', updateWHR);
  });
  Lume.metricsInputsBound = true;
}

function loadMetricsForm() {
  Lume.bindMetricsInputs();
  const m = Lume.appData.metrics || {};
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null && !isNaN(val)) el.value = val;
  };
  set('met-waist', m.waist);
  set('met-hips', m.hips);
  set('met-chest', m.chest);
  set('met-bf', m.bf);
  Lume.updateWHR();
}

function updateWHR() {
  const numEl = document.getElementById('whr-num');
  const labelEl = document.getElementById('whr-label');
  const barEl = document.getElementById('whr-bar');
  if (!numEl || !labelEl) return;

  const waistIn = document.getElementById('met-waist');
  const hipsIn = document.getElementById('met-hips');
  const waistRaw = waistIn?.value?.trim() ?? '';
  const hipsRaw = hipsIn?.value?.trim() ?? '';
  const waist = waistRaw !== '' ? parseFloat(waistRaw) : Lume.appData.metrics?.waist;
  const hips = hipsRaw !== '' ? parseFloat(hipsRaw) : Lume.appData.metrics?.hips;

  if (!waist || !hips || isNaN(waist) || isNaN(hips) || hips <= 0 || waist <= 0) {
    numEl.textContent = '—';
    if (barEl) barEl.style.width = '0%';
    labelEl.textContent = waistRaw || hipsRaw
      ? 'Enter both waist and hip (cm)'
      : 'Enter waist and hip above';
    return;
  }

  const whr = waist / hips;
  numEl.textContent = whr.toFixed(2);
  if (barEl) {
    const pct = Math.min(100, Math.max(8, (whr / 1.0) * 100));
    barEl.style.width = pct + '%';
    barEl.style.background = whr < 0.80
      ? 'linear-gradient(90deg,#4ade80,#22c55e)'
      : whr <= 0.85
        ? 'linear-gradient(90deg,#fbbf24,#f59e0b)'
        : 'linear-gradient(90deg,#f87171,#ef4444)';
  }
  const label = whr < 0.80 ? '✅ Healthy ratio (< 0.80)' : whr <= 0.85 ? '⚠️ Moderate (0.80–0.85)' : '⛔ High risk (> 0.85)';
  labelEl.textContent = label;
}
Lume.updateMetrics = updateMetrics;
Lume.saveMetrics = saveMetrics;
Lume.bindMetricsInputs = bindMetricsInputs;
Lume.loadMetricsForm = loadMetricsForm;
Lume.updateWHR = updateWHR;
})();
