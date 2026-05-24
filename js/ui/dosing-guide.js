/** dosing-guide */
(function() {
'use strict';
window.Lume = window.Lume || {};

function formatBeginnerDose(b) {
  const unitsStr = b.unitsRange
    ? Lume.formatSyringeUnitsRange(b.units, parseInt(String(b.unitsRange).split(/[–-]/)[1], 10) || b.units)
    : Lume.formatSyringeUnits(b.units);
  if (b.doseMg) return `${b.doseLabel} · ${unitsStr}`;
  return `${b.doseLabel} · ${unitsStr}`;
}

function renderDosingGuide() {
  const el = document.getElementById('dosing-guide-cards');
  if (!el) return;
  let html = '';
  Object.keys(Lume.PEPTIDE_INFO).forEach(p => {
    const info = Lume.PEPTIDE_INFO[p];
    const b = info.beginner;
    if (!b) return;
    const concStr = info.concMcgPerMl >= 1000
      ? (info.concMcgPerMl / 1000) + ' mg/ml'
      : info.concMcgPerMl + ' mcg/ml';
    const titrationHtml = b.titration ? `
      <div style="margin-top:14px;">
        <div style="font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Weekly titration (kit label)</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${b.titration.map(t => `
            <div style="display:flex;justify-content:space-between;padding:8px 12px;background:rgba(${Lume.hexToRgb(info.color)},0.06);border-radius:10px;border:1px solid rgba(${Lume.hexToRgb(info.color)},0.12);">
              <span style="font-size:13px;">Weeks ${t.weeks}</span>
              <span style="font-size:13px;font-weight:700;color:${info.color};">${t.doseMg} mg · ${Lume.formatSyringeUnits(t.units)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';
    html += `
    <div class="glass glow-${p}" style="border-left:4px solid ${info.color};overflow:hidden;">
      <div style="padding:22px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
          <div style="width:48px;height:48px;border-radius:14px;background:rgba(${Lume.hexToRgb(info.color)},0.15);display:flex;align-items:center;justify-content:center;font-size:24px;">${info.icon}</div>
          <div>
            <div style="font-size:18px;font-weight:700;color:${info.color};">${info.name}</div>
            <div style="font-size:12px;color:var(--muted);">${info.brand || 'XENOGENIX'} · ${info.totalMg} mg vial</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;">
          <div class="glass" style="padding:16px;border:1px solid rgba(${Lume.hexToRgb(info.color)},0.2);">
            <div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px;">Step 1 — Mix</div>
            <div style="font-size:28px;font-weight:700;color:${info.color};">${b.waterMl}<span style="font-size:16px;font-weight:500;"> ml</span></div>
            <div style="font-size:12px;color:var(--muted);margin-top:4px;">Bacteriostatic water</div>
            <div style="font-size:11px;color:var(--muted);margin-top:8px;line-height:1.5;">${b.waterNote}</div>
          </div>
          <div class="glass" style="padding:16px;border:1px solid rgba(${Lume.hexToRgb(info.color)},0.25);background:rgba(${Lume.hexToRgb(info.color)},0.08);">
            <div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px;">Step 2 — Beginner dose</div>
            <div style="font-size:15px;font-weight:700;color:${info.color};line-height:1.4;">${Lume.formatBeginnerDose(b)}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:8px;">→ ${concStr} after mixing</div>
          </div>
        </div>

        <ul style="font-size:13px;color:var(--muted);line-height:1.7;margin:0 0 14px;padding-left:18px;">
          ${(info.reconSteps || []).map(s => `<li>${s}</li>`).join('')}
        </ul>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <span style="padding:6px 12px;background:rgba(${Lume.hexToRgb(info.color)},0.1);border-radius:20px;font-size:12px;"><i class="fa fa-calendar-check mr-1" style="color:${info.color};"></i> ${b.frequency}</span>
          <span style="padding:6px 12px;background:rgba(255,255,255,0.04);border-radius:20px;font-size:12px;"><i class="fa fa-clock mr-1"></i> ${b.timing}</span>
          <span style="padding:6px 12px;background:rgba(255,255,255,0.04);border-radius:20px;font-size:12px;"><i class="fa fa-syringe mr-1"></i> ${b.injType}</span>
        </div>

        ${titrationHtml}

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <button class="btn-pink" style="padding:10px 18px;font-size:13px;" onclick="Lume.openLogWithPeptide('${p}')">
            <i class="fa fa-syringe mr-1"></i> Log this dose
          </button>
          <button class="btn-ghost" style="padding:10px 18px;font-size:13px;" onclick="Lume.prefillCalculator('${p}')">
            <i class="fa fa-calculator mr-1"></i> Open calculator
          </button>
        </div>
      </div>
    </div>`;
  });
  el.innerHTML = html;
}

function openLogWithPeptide(peptideId, dateStr) {
  Lume.openLogFromSchedule(peptideId, dateStr);
}

function scheduleTimeForSlot(timeSlot) {
  if (timeSlot === 'morning') return '07:00';
  if (timeSlot === 'evening') return '20:00';
  if (timeSlot === 'weekly') return '09:00';
  return '12:00';
}

function showLogInspiration(peptide) {
  const info = Lume.PEPTIDE_INFO[peptide] || {};
  const pool = Lume.LOG_INSPIRATION[peptide] || Lume.LOG_INSPIRATION.default;
  const msg = pool[Math.floor(Math.random() * pool.length)];
  const iconEl = document.getElementById('log-inspire-icon');
  const titleEl = document.getElementById('log-inspire-title');
  const msgEl = document.getElementById('log-inspire-message');
  if (iconEl) iconEl.textContent = info.icon || '✨';
  if (titleEl) {
    titleEl.textContent = info.name ? `${info.name} logged` : 'Dose logged';
    titleEl.style.color = info.color || '#ff4fd8';
  }
  if (msgEl) msgEl.textContent = msg;
  Lume.openModal('log-inspire-modal');
}

function closeLogInspiration() {
  Lume.closeModal('log-inspire-modal');
  Lume.showPage('dashboard');
  setTimeout(() => {
    Lume.renderDashboard();
    Lume.renderDashWeightChart();
    if (Lume.selectedDashScheduleDay) Lume.renderDashScheduleDayDetail(Lume.selectedDashScheduleDay);
    if (Lume.selectedCalDay) Lume.selectCalDay(Lume.selectedCalDay);
  }, 50);
}

function refreshScheduleViews() {
  Lume.renderTodayChecklist();
  Lume.renderDashboardSchedule();
  if (Lume.selectedDashScheduleDay) Lume.renderDashScheduleDayDetail(Lume.selectedDashScheduleDay);
  if (Lume.selectedCalDay) Lume.selectCalDay(Lume.selectedCalDay);
  const calPage = document.getElementById('page-calendar');
  if (calPage?.classList.contains('active')) Lume.renderCalendar();
}

function logScheduledDose(peptideId, dateStr, timeSlot) {
  Lume.ensureScheduleConfig();
  const sd = Lume.appData.scheduledDoses.find(s =>
    s.date === dateStr && s.peptide === peptideId && s.timeSlot === timeSlot
  );
  if (!sd) {
    Lume.showToast('Dose not found on schedule', 'error');
    return;
  }
  if (sd.completed) {
    Lume.showToast('Already logged for this slot', 'motsc');
    return;
  }

  const info = Lume.PEPTIDE_INFO[peptideId];
  if (!info) return;

  const units = sd.units;
  const ml = Lume.unitsToMl(units);
  const mcgDisplay = sd.doseLabel || (sd.mcg >= 1000
    ? (sd.mcg / 1000).toFixed(1) + ' mg'
    : sd.mcg + ' mcg');

  const log = {
    id: Date.now(),
    date: dateStr,
    time: Lume.scheduleTimeForSlot(timeSlot),
    peptide: peptideId,
    scheduleTimeSlot: timeSlot,
    volumeMl: ml,
    units: units,
    mcg: mcgDisplay,
    site: 'Abdomen',
    notes: '',
    mood: '',
    energy: 5,
    sleep: 7,
    water: 8,
    appetite: 5,
    sideEffects: [],
  };

  Lume.appData.logs.push(log);
  Lume.markScheduleComplete(dateStr, peptideId, log.time, timeSlot);
  Lume.syncScheduleWithLogs();

  if (!Lume.appData.inventory[peptideId]) {
    Lume.appData.inventory[peptideId] = { usedMg: 0, reconDate: null };
  }
  const mgUsed = (units * (info.concMcgPerMl / 100)) / 1000;
  Lume.appData.inventory[peptideId].usedMg = (Lume.appData.inventory[peptideId].usedMg || 0) + mgUsed;

  Lume.saveData();
  Lume.updateSidebar();
  Lume.showPage('dashboard');
  Lume.refreshScheduleViews();

  const streak = Lume.calcStreak();
  if (streak > 0 && streak % 7 === 0) {
    setTimeout(() => Lume.confetti(), 400);
  }

  Lume.showLogInspiration(peptideId);
}

function bindScheduleLogButtons() {
  if (window._scheduleLogBound) return;
  window._scheduleLogBound = true;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.schedule-log-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const { peptide, date, slot } = btn.dataset;
    if (peptide && date && slot) Lume.logScheduledDose(peptide, date, slot);
  });
}

function openLogFromSchedule(peptideId, dateStr, timeSlot) {
  if (dateStr && timeSlot) {
    Lume.logScheduledDose(peptideId, dateStr, timeSlot);
    return;
  }
  Lume.pendingScheduleLog = null;
  if (dateStr) {
    Lume.pendingScheduleLog = {
      date: dateStr,
      peptide: peptideId,
      timeSlot: timeSlot || null,
      doseId: timeSlot ? Lume.scheduleDoseId(dateStr, peptideId, timeSlot) : null,
    };
  }
  Lume.showPage('log');
  setTimeout(() => {
    const sel = document.getElementById('log-peptide');
    const dateInput = document.getElementById('log-date');
    const timeInput = document.getElementById('log-time');
    if (dateInput && dateStr) dateInput.value = dateStr;
    else if (!dateStr) {
      const now = new Date();
      if (dateInput) dateInput.value = Lume.formatDate(now);
      if (timeInput) timeInput.value = now.toTimeString().slice(0, 5);
    }
    if (timeInput) {
      timeInput.value = timeSlot ? Lume.scheduleTimeForSlot(timeSlot) : (timeInput.value || new Date().toTimeString().slice(0, 5));
    }
    if (sel) {
      sel.value = peptideId;
      Lume.updateDoseOptions();
      const doseSel = document.getElementById('log-dose-level');
      if (doseSel && doseSel.options.length > 1) {
        if (peptideId === 'reta' && dateStr && Lume.appData.schedule) {
          const weekIdx = Lume.getWeekIndexFromStart(dateStr, Lume.appData.schedule.protocolStartDate);
          doseSel.value = weekIdx <= 2 ? '0' : weekIdx <= 4 ? '1' : '2';
        } else {
          doseSel.value = '0';
        }
        Lume.updateDoseFromLevel();
      }
    }
  }, 50);
}

function prefillCalculator(peptideId) {
  const info = Lume.PEPTIDE_INFO[peptideId];
  if (!info) return;
  Lume.showPage('calculator');
  setTimeout(() => {
    const rp = document.getElementById('rc-peptide');
    const rw = document.getElementById('rc-water');
    const up = document.getElementById('uc-peptide');
    const uu = document.getElementById('uc-units');
    if (rp) rp.value = info.totalMg;
    if (rw) rw.value = info.reconWater;
    if (up) up.value = peptideId;
    if (uu && info.beginner) uu.value = info.beginner.units;
    Lume.calcReconstitution();
    Lume.calcUnits();
  }, 50);
}
Lume.formatBeginnerDose = formatBeginnerDose;
Lume.renderDosingGuide = renderDosingGuide;
Lume.openLogWithPeptide = openLogWithPeptide;
Lume.scheduleTimeForSlot = scheduleTimeForSlot;
Lume.showLogInspiration = showLogInspiration;
Lume.closeLogInspiration = closeLogInspiration;
Lume.refreshScheduleViews = refreshScheduleViews;
Lume.logScheduledDose = logScheduledDose;
Lume.bindScheduleLogButtons = bindScheduleLogButtons;
Lume.openLogFromSchedule = openLogFromSchedule;
Lume.prefillCalculator = prefillCalculator;
})();
