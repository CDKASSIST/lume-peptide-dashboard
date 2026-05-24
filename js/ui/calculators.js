/** calculators */
(function() {
'use strict';
window.Lume = window.Lume || {};

function calcReconstitution() {
  const mg = parseFloat(document.getElementById('rc-peptide').value);
  const ml = parseFloat(document.getElementById('rc-water').value);
  const res = document.getElementById('rc-result');
  if (isNaN(mg) || isNaN(ml) || ml <= 0) { res.style.display = 'none'; return; }
  const mcgPerMl = (mg * 1000) / ml;
  const mcgPerUnit = mcgPerMl / 100;
  res.style.display = 'block';
  document.getElementById('rc-conc').textContent = mcgPerMl >= 1000 ? (mcgPerMl/1000).toFixed(2)+' mg/ml' : mcgPerMl.toFixed(0)+' mcg/ml';
  document.getElementById('rc-units-per-ml').textContent = mcgPerUnit.toFixed(2) + ' mcg per unit on a U-100 syringe';
}

function calcUnits() {
  const p = document.getElementById('uc-peptide').value;
  const units = parseFloat(document.getElementById('uc-units').value);
  const res = document.getElementById('uc-result');
  if (!p || isNaN(units)) { res.style.display = 'none'; return; }
  const info = Lume.PEPTIDE_INFO[p];
  if (!info) return;
  const mcgPerUnit = info.concMcgPerMl / Lume.SYRINGE_UNITS_PER_ML;
  const mcg = units * mcgPerUnit;
  res.style.display = 'block';
  document.getElementById('uc-dose').textContent = mcg >= 1000 ? (mcg/1000).toFixed(3) + ' mg (' + mcg.toFixed(0) + ' mcg)' : mcg.toFixed(0) + ' mcg';
}

function calcRemaining() {
  const start = parseFloat(document.getElementById('rv-start').value);
  const used = parseFloat(document.getElementById('rv-used').value);
  const res = document.getElementById('rv-result');
  if (isNaN(start) || isNaN(used)) { res.style.display = 'none'; return; }
  const rem = Math.max(0, start - used);
  const pct = (rem / start) * 100;
  res.style.display = 'block';
  document.getElementById('rv-remain').textContent = rem.toFixed(2) + ' mg (' + pct.toFixed(0) + '%)';
  document.getElementById('rv-bar').style.width = pct + '%';
}

function calcWeekly() {
  const dose = parseFloat(document.getElementById('we-dose').value);
  const freq = parseFloat(document.getElementById('we-freq').value);
  const res = document.getElementById('we-result');
  if (isNaN(dose) || isNaN(freq)) { res.style.display = 'none'; return; }
  const weekly = dose * freq;
  const monthly = weekly * 4.33;
  res.style.display = 'block';
  document.getElementById('we-total').textContent = weekly >= 1000 ? (weekly/1000).toFixed(2) + ' mg' : weekly.toFixed(0) + ' mcg';
  document.getElementById('we-monthly').textContent = monthly >= 1000 ? (monthly/1000).toFixed(2) + ' mg / month' : monthly.toFixed(0) + ' mcg / month';
}
Lume.calcReconstitution = calcReconstitution;
Lume.calcUnits = calcUnits;
Lume.calcRemaining = calcRemaining;
Lume.calcWeekly = calcWeekly;
})();
