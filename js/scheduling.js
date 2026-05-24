/** scheduling */
(function() {
'use strict';
window.Lume = window.Lume || {};

function ensureScheduleConfig() {
  if (!Lume.appData.schedule) {
    Lume.appData.schedule = { ...Lume.DEFAULT_SCHEDULE };
  } else {
    Lume.appData.schedule = { ...Lume.DEFAULT_SCHEDULE, ...Lume.appData.schedule };
    Lume.appData.schedule.peptidesActive = [...new Set([
      ...(Lume.appData.schedule.peptidesActive || []),
      ...Lume.DEFAULT_SCHEDULE.peptidesActive,
    ])];
    if (!Lume.appData.schedule.motscWeekdays?.length) {
      Lume.appData.schedule.motscWeekdays = [...Lume.DEFAULT_SCHEDULE.motscWeekdays];
    }
    if (!Lume.appData.schedule.cjcSlots?.length) {
      Lume.appData.schedule.cjcSlots = [...Lume.DEFAULT_SCHEDULE.cjcSlots];
    }
  }
  if (!Lume.appData.scheduledDoses) Lume.appData.scheduledDoses = [];
}

function repairSchedulePeptides() {
  Lume.ensureScheduleConfig();
  const required = Lume.DEFAULT_SCHEDULE.peptidesActive;
  const active = Lume.appData.schedule.peptidesActive || [];
  const missingPeptide = required.some(p => !active.includes(p));
  const hasMotsc = (Lume.appData.scheduledDoses || []).some(sd => sd.peptide === 'motsc');
  const hasGhk = (Lume.appData.scheduledDoses || []).some(sd => sd.peptide === 'ghkcu');
  const hasCjc = (Lume.appData.scheduledDoses || []).some(sd => sd.peptide === 'cjc');
  const hasReta = (Lume.appData.scheduledDoses || []).some(sd => sd.peptide === 'reta');
  if (missingPeptide || !hasMotsc || !hasGhk || !hasCjc || !hasReta) {
    Lume.appData.schedule.peptidesActive = [...new Set([...active, ...required])];
    Lume.generateScheduledDoses(true);
    Lume.saveData();
  }
}

function scheduleDoseId(date, peptide, timeSlot) {
  return date + '_' + peptide + '_' + timeSlot;
}

function getWeekIndexFromStart(dateStr, startDateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  const start = new Date(startDateStr + 'T12:00:00');
  const diffDays = Math.floor((d - start) / 86400000);
  return Math.max(0, Math.floor(diffDays / 7));
}

function getRetaDoseForWeek(weekIndex) {
  const titration = Lume.PEPTIDE_INFO.reta.beginner.titration;
  if (weekIndex <= 2) return { doseMg: 2.5, units: 10, doseLabel: '2.5 mg (weeks 1–3)', mcg: 2500 };
  if (weekIndex <= 4) return { doseMg: 5, units: 20, doseLabel: '5 mg (weeks 4–5)', mcg: 5000 };
  return { doseMg: 7.5, units: 30, doseLabel: '7.5 mg (week 6+)', mcg: 7500 };
}

function getScheduledForDate(dateStr) {
  Lume.ensureScheduleConfig();
  return (Lume.appData.scheduledDoses || []).filter(sd => sd.date === dateStr)
    .sort((a, b) => Lume.slotOrder(a.timeSlot) - Lume.slotOrder(b.timeSlot));
}

function slotOrder(slot) {
  const o = { morning: 0, any: 1, evening: 2 };
  return o[slot] ?? 1;
}

function syncScheduleWithLogs() {
  if (!Lume.appData.scheduledDoses?.length) return;
  const usedLogIds = new Set();
  Lume.appData.scheduledDoses.forEach(sd => {
    sd.completed = false;
    sd.logId = null;
  });
  Lume.appData.scheduledDoses.forEach(sd => {
    const match = Lume.appData.logs.find(l =>
      !usedLogIds.has(l.id) &&
      l.date === sd.date &&
      l.peptide === sd.peptide &&
      Lume.matchScheduleLog(l, sd)
    );
    if (match) {
      sd.completed = true;
      sd.logId = match.id;
      usedLogIds.add(match.id);
    }
  });
}

function matchScheduleLog(log, scheduled) {
  if (scheduled.peptide !== log.peptide || scheduled.date !== log.date) return false;
  if (log.scheduleTimeSlot) return scheduled.timeSlot === log.scheduleTimeSlot;
  if (scheduled.peptide === 'cjc') {
    if (!log.time) return false;
    const h = parseInt(String(log.time).split(':')[0], 10);
    const slot = h < 14 ? 'morning' : 'evening';
    return scheduled.timeSlot === slot;
  }
  return true;
}

function markScheduleComplete(date, peptide, time, timeSlot) {
  Lume.ensureScheduleConfig();
  const pending = Lume.appData.scheduledDoses.filter(
    sd => sd.date === date && sd.peptide === peptide && !sd.completed
  );
  if (!pending.length) return;
  let slot = pending[0];
  if (timeSlot) {
    slot = pending.find(s => s.timeSlot === timeSlot) || pending[0];
  } else if (peptide === 'cjc' && time) {
    const h = parseInt(String(time).split(':')[0], 10);
    const preferred = h < 14 ? 'morning' : 'evening';
    slot = pending.find(s => s.timeSlot === preferred) || pending[0];
  }
  if (slot) slot.completed = true;
}

function generateScheduledDoses(regenerate) {
  Lume.ensureScheduleConfig();
  const s = Lume.appData.schedule;
  if (!regenerate && Lume.appData.scheduledDoses.length > 0) {
    Lume.syncScheduleWithLogs();
    return;
  }

  const doses = [];
  const start = new Date(s.protocolStartDate + 'T12:00:00');
  const end = new Date(start);
  end.setDate(end.getDate() + s.horizonWeeks * 7);

  for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
    const dateStr = Lume.formatDate(d);
    const dow = d.getDay();
    const weekIdx = Lume.getWeekIndexFromStart(dateStr, s.protocolStartDate);

    if (s.peptidesActive.includes('ghkcu')) {
      const beg = Lume.PEPTIDE_INFO.ghkcu.beginner;
      doses.push({
        id: Lume.scheduleDoseId(dateStr, 'ghkcu', 'any'),
        date: dateStr, peptide: 'ghkcu', timeSlot: 'any', timeLabel: 'Any time',
        units: beg.units, mcg: beg.doseMcg, doseLabel: beg.doseLabel,
        completed: false, logId: null,
      });
    }

    if (s.peptidesActive.includes('cjc')) {
      const beg = Lume.PEPTIDE_INFO.cjc.beginner;
      s.cjcSlots.forEach(slot => {
        doses.push({
          id: Lume.scheduleDoseId(dateStr, 'cjc', slot),
          date: dateStr, peptide: 'cjc', timeSlot: slot,
          timeLabel: slot === 'morning' ? 'Morning (fasted)' : 'Evening (fasted)',
          units: beg.units, mcg: beg.doseMcg, doseLabel: beg.doseLabel,
          completed: false, logId: null,
        });
      });
    }

    if (s.peptidesActive.includes('motsc') && s.motscWeekdays.includes(dow)) {
      const beg = Lume.PEPTIDE_INFO.motsc.beginner;
      doses.push({
        id: Lume.scheduleDoseId(dateStr, 'motsc', 'morning'),
        date: dateStr, peptide: 'motsc', timeSlot: 'morning',
        timeLabel: 'Morning or pre-workout',
        units: beg.units, mcg: beg.doseMcg, doseLabel: beg.doseLabel,
        completed: false, logId: null,
      });
    }

    if (s.peptidesActive.includes('reta') && dow === s.retaWeekday) {
      const reta = Lume.getRetaDoseForWeek(weekIdx);
      doses.push({
        id: Lume.scheduleDoseId(dateStr, 'reta', 'weekly'),
        date: dateStr, peptide: 'reta', timeSlot: 'weekly',
        timeLabel: 'Weekly (same day each week)',
        units: reta.units, mcg: reta.mcg, doseLabel: reta.doseLabel,
        completed: false, logId: null,
      });
    }
  }

  Lume.appData.scheduledDoses = doses;
  Lume.syncScheduleWithLogs();
  Lume.saveData();
}

function seedScheduleIfNeeded() {
  Lume.ensureScheduleConfig();
  Lume.repairSchedulePeptides();
  if (!Lume.appData.scheduledDoses.length) {
    Lume.generateScheduledDoses(true);
    Lume.showToast('Schedule ready from 24 May 2026', 'motsc');
  } else {
    Lume.syncScheduleWithLogs();
    Lume.saveData();
  }
}

function formatScheduleDateLabel(dateStr) {
  const today = Lume.formatDate(new Date());
  const tomorrow = Lume.formatDate(new Date(Date.now() + 86400000));
  if (dateStr === today) return 'Today';
  if (dateStr === tomorrow) return 'Tomorrow';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function renderScheduleDoseRow(sd, showDate) {
  const info = Lume.PEPTIDE_INFO[sd.peptide] || {};
  const done = sd.completed;
  const mcgStr = sd.mcg >= 1000 ? (sd.mcg / 1000) + ' mg' : sd.mcg + ' mcg';
  return `<div class="${done ? 'schedule-row-done' : ''}" style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(${Lume.hexToRgb(info.color)},${done ? '0.05' : '0.08'});border:1px solid ${done ? 'rgba(255,100,180,0.06)' : info.color + '33'};">
    <div style="width:28px;height:28px;border-radius:50%;background:${done ? info.color : 'rgba(255,255,255,0.06)'};display:flex;align-items:center;justify-content:center;font-size:13px;">
      ${done ? '<i class="fa fa-check" style="color:white;font-size:11px;"></i>' : info.icon}
    </div>
    <div style="flex:1;min-width:0;">
      ${showDate ? `<div style="font-size:10px;color:var(--muted);margin-bottom:2px;">${Lume.formatScheduleDateLabel(sd.date)}</div>` : ''}
      <div class="schedule-title" style="font-size:13px;font-weight:600;color:${done ? 'var(--muted)' : info.color};">${info.name}</div>
      <div style="font-size:11px;color:var(--muted);">${sd.timeLabel} · ${sd.doseLabel || mcgStr} · ${Lume.formatScheduleVolume(sd)}</div>
    </div>
    ${done ? '<span style="font-size:11px;color:var(--muted);">Done</span>' : `<button type="button" class="btn-ghost schedule-log-btn" style="padding:6px 10px;font-size:11px;flex-shrink:0;" data-peptide="${sd.peptide}" data-date="${sd.date}" data-slot="${sd.timeSlot}">Log</button>`}
  </div>`;
}

function renderDashScheduleDayDetail(dateStr) {
  const el = document.getElementById('dash-schedule-day-detail');
  if (!el) return;
  Lume.selectedDashScheduleDay = dateStr;
  Lume.highlightCalendarDay('dash-schedule-calendar', dateStr, 'selected-dash');
  const allDoses = Lume.getScheduledForDate(dateStr);
  const doses = Lume.getPendingScheduledForDate(dateStr);
  const d = new Date(dateStr + 'T12:00:00');
  const label = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  if (!allDoses.length) {
    el.innerHTML = `<div style="font-size:12px;color:var(--muted);padding:8px 0;"><strong>${label}</strong> — no doses scheduled</div>`;
    return;
  }
  if (!doses.length) {
    el.innerHTML = `<div style="font-size:12px;color:var(--muted);padding:8px 0;"><strong>${label}</strong> — all doses logged ✓</div>`;
    return;
  }
  el.innerHTML = `<div style="font-size:12px;font-weight:600;margin-bottom:8px;">${label} (${doses.length} dose${doses.length > 1 ? 's' : ''})</div>` +
    doses.map(sd => Lume.renderScheduleDoseRow(sd, false)).join('');
  Lume.syncDashUpcomingListHeight();
}

function syncDashUpcomingListHeight() {
  const calWrap = document.querySelector('.dash-cal-wrap');
  const listEl = document.getElementById('dashboard-upcoming-list');
  const panel = document.querySelector('.dash-upcoming-panel');
  if (!listEl) return;
  if (window.innerWidth <= 720) {
    listEl.style.maxHeight = '280px';
  } else if (calWrap && panel) {
    const titleEl = panel.firstElementChild;
    const titleH = titleEl ? titleEl.offsetHeight + 8 : 0;
    listEl.style.maxHeight = Math.max(160, calWrap.offsetHeight - titleH) + 'px';
  }
}

function changeDashScheduleMonth(dir) {
  Lume.dashScheduleMonth = new Date(Lume.dashScheduleMonth.getFullYear(), Lume.dashScheduleMonth.getMonth() + dir, 1);
  Lume.renderDashboardSchedule();
}

function renderDashboardSchedule() {
  Lume.ensureScheduleConfig();
  Lume.renderDashCalendarLegend();
  const sub = document.getElementById('dash-schedule-subtitle');
  if (sub) {
    const start = Lume.appData.schedule.protocolStartDate;
    sub.textContent = `Protocol from ${new Date(start + 'T12:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })} · MOTS-C Mon/Wed/Fri · all 4 peptides`;
  }

  const year = Lume.dashScheduleMonth.getFullYear();
  const month = Lume.dashScheduleMonth.getMonth();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const lbl = document.getElementById('dash-cal-month-label');
  if (lbl) lbl.textContent = monthNames[month] + ' ' + year;

  const calEl = document.getElementById('dash-schedule-calendar');
  if (calEl) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = Lume.formatDate(new Date());
    let html = '';
    for (let i = 0; i < firstDay; i++) html += '<div></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const scheduled = Lume.getScheduledForDate(dateStr);
      const isToday = dateStr === today;
      const isSelected = Lume.selectedDashScheduleDay === dateStr;
      const doseClass = Lume.getDashDoseDayClass(scheduled);
      const bars = Lume.buildDashCalendarBars(dateStr);
      html += `<div class="cal-day ${isToday ? 'today' : ''} ${doseClass} ${isSelected ? 'selected-dash' : ''}" data-date="${dateStr}" onclick="Lume.renderDashScheduleDayDetail('${dateStr}')">
        <span class="cal-day-num">${d}</span>
        ${bars ? `<div class="cal-event-bars">${bars}</div>` : ''}
      </div>`;
    }
    calEl.innerHTML = html;
  }

  if (!Lume.selectedDashScheduleDay) Lume.selectedDashScheduleDay = Lume.formatDate(new Date());
  Lume.renderDashScheduleDayDetail(Lume.selectedDashScheduleDay);

  const listEl = document.getElementById('dashboard-upcoming-list');
  if (listEl) {
    const today = Lume.formatDate(new Date());
    const rows = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const ds = Lume.formatDate(d);
      const doses = Lume.getPendingScheduledForDate(ds);
      doses.forEach(sd => rows.push({ ...sd, showDate: true, dayLabel: Lume.formatScheduleDateLabel(ds) }));
    }
    if (!rows.length) {
      listEl.innerHTML = '<div style="font-size:13px;color:var(--muted);padding:12px;">No pending doses in the next 7 days.</div>';
    } else {
      let html = '';
      let lastDay = '';
      rows.forEach(sd => {
        if (sd.date !== lastDay) {
          lastDay = sd.date;
          html += `<div style="font-size:11px;font-weight:600;color:var(--muted);margin-top:8px;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">${sd.dayLabel}</div>`;
        }
        html += Lume.renderScheduleDoseRow(sd, false);
      });
      listEl.innerHTML = html;
    }
  }

  const tbody = document.getElementById('dash-full-schedule-tbody');
  if (tbody) {
    const start = Lume.appData.schedule.protocolStartDate;
    const end = new Date(start + 'T12:00:00');
    end.setDate(end.getDate() + 28);
    const endStr = Lume.formatDate(end);
    const subset = Lume.appData.scheduledDoses.filter(sd => sd.date >= start && sd.date <= endStr);
    tbody.innerHTML = subset.map(sd => {
      const info = Lume.PEPTIDE_INFO[sd.peptide] || {};
      const d = new Date(sd.date + 'T12:00:00');
      return `<tr>
        <td>${d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</td>
        <td style="color:${info.color};">${info.name}</td>
        <td>${sd.timeLabel}</td>
        <td>${sd.doseLabel}</td>
        <td>${Lume.formatScheduleVolume(sd)}</td>
        <td>${sd.completed ? '✓ Done' : 'Planned'}</td>
      </tr>`;
    }).join('');
  }
  requestAnimationFrame(syncDashUpcomingListHeight);
}
Lume.ensureScheduleConfig = ensureScheduleConfig;
Lume.repairSchedulePeptides = repairSchedulePeptides;
Lume.scheduleDoseId = scheduleDoseId;
Lume.getWeekIndexFromStart = getWeekIndexFromStart;
Lume.getRetaDoseForWeek = getRetaDoseForWeek;
Lume.getScheduledForDate = getScheduledForDate;
Lume.slotOrder = slotOrder;
Lume.syncScheduleWithLogs = syncScheduleWithLogs;
Lume.matchScheduleLog = matchScheduleLog;
Lume.markScheduleComplete = markScheduleComplete;
Lume.generateScheduledDoses = generateScheduledDoses;
Lume.seedScheduleIfNeeded = seedScheduleIfNeeded;
Lume.formatScheduleDateLabel = formatScheduleDateLabel;
Lume.renderScheduleDoseRow = renderScheduleDoseRow;
Lume.renderDashScheduleDayDetail = renderDashScheduleDayDetail;
Lume.syncDashUpcomingListHeight = syncDashUpcomingListHeight;
Lume.changeDashScheduleMonth = changeDashScheduleMonth;
Lume.renderDashboardSchedule = renderDashboardSchedule;

function migrateScheduleStartDate() {
  Lume.ensureScheduleConfig();
  if (Lume.appData.schedule.protocolStartDate === '2026-05-25') {
    Lume.appData.schedule.protocolStartDate = '2026-05-24';
    Lume.appData.schedule.retaWeekday = 0;
    Lume.generateScheduledDoses(true);
    Lume.saveData();
  }
}
Lume.migrateScheduleStartDate = migrateScheduleStartDate;
})();