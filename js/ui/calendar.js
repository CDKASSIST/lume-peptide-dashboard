/** calendar */
(function() {
'use strict';
window.Lume = window.Lume || {};

function changeMonth(dir) {
  Lume.calCurrentDate = new Date(Lume.calCurrentDate.getFullYear(), Lume.calCurrentDate.getMonth() + dir, 1);
  Lume.renderCalendar();
}

function highlightCalendarDay(gridId, dateStr, selectedClass) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.querySelectorAll('.cal-day[data-date]').forEach(cell => {
    cell.classList.toggle(selectedClass, cell.dataset.date === dateStr);
  });
}

function renderCalendar() {
  const year = Lume.calCurrentDate.getFullYear();
  const month = Lume.calCurrentDate.getMonth();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal-month-label').textContent = monthNames[month] + ' ' + year;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = Lume.formatDate(new Date());
  if (!Lume.selectedCalDay) Lume.selectedCalDay = today;

  let html = '';
  // Empty cells
  for (let i = 0; i < firstDay; i++) html += '<div></div>';

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const dayLogs = Lume.appData.logs.filter(l => l.date === dateStr);
    const scheduled = Lume.getScheduledForDate(dateStr);
    const isToday = dateStr === today;
    const isSelected = Lume.selectedCalDay === dateStr;
    const hasScheduled = scheduled.length > 0;

    const peptideDots = Lume.PEPTIDE_CALENDAR_ORDER.map(p => {
      const doses = scheduled.filter(sd => sd.peptide === p);
      if (!doses.length) return '';
      const c = Lume.PEPTIDE_INFO[p]?.color;
      const pending = doses.some(sd => !sd.completed);
      if (pending) {
        return `<span class="cal-dot cal-dot-scheduled" style="color:${c};border-color:${c};" title="${Lume.PEPTIDE_INFO[p].name}"></span>`;
      }
      return `<span class="cal-dot" style="background:${c};opacity:0.45;" title="${Lume.PEPTIDE_INFO[p].name}"></span>`;
    }).join('');

    const dayNumClass = isSelected ? 'cal-day-num-selected' : '';
    html += `<div class="cal-day ${isToday?'today':''} ${isSelected?'selected':''} ${hasScheduled?'has-scheduled':''}" data-date="${dateStr}" onclick="Lume.selectCalDay('${dateStr}', ${d})">
      <span class="${dayNumClass}">${d}</span>
      ${peptideDots ? `<div style="display:flex;flex-wrap:wrap;justify-content:center;margin-top:2px;">${peptideDots}</div>` : ''}
    </div>`;
  }
  document.getElementById('cal-grid').innerHTML = html;
  if (Lume.selectedCalDay) {
    Lume.highlightCalendarDay('cal-grid', Lume.selectedCalDay, 'selected');
    const [sy, sm, sd] = Lume.selectedCalDay.split('-');
    if (parseInt(sy, 10) === year && parseInt(sm, 10) === month + 1) {
      Lume.selectCalDay(Lume.selectedCalDay, parseInt(sd, 10));
    }
  }
}

function selectCalDay(dateStr, day) {
  Lume.selectedCalDay = dateStr;
  Lume.highlightCalendarDay('cal-grid', dateStr, 'selected');
  const dayLogs = Lume.appData.logs.filter(l => l.date === dateStr);
  const scheduled = Lume.getPendingScheduledForDate(dateStr);
  const d = new Date(dateStr + 'T12:00');
  document.getElementById('cal-selected-label').textContent = d.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });

  let html = '';
  if (scheduled.length) {
    html += `<div style="font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;margin-bottom:8px;">Planned</div>`;
    html += scheduled.map(sd => Lume.renderScheduleDoseRow(sd, false)).join('');
  }
  if (dayLogs.length) {
    html += `<div style="font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;margin:${scheduled.length ? '14px' : '0'} 0 8px;">Logged</div>`;
    dayLogs.forEach(log => {
      const info = Lume.PEPTIDE_INFO[log.peptide];
      if (!info) return;
      html += `<div class="glass" style="padding:12px;margin-bottom:10px;border-left:3px solid ${info.color};">
        <div style="font-size:13px;font-weight:600;color:${info.color};margin-bottom:4px;">${info.icon} ${info.name}</div>
        <div style="font-size:12px;color:var(--muted);">${log.time || '–'} · ${Lume.formatLogVolume(log)} · ${log.mcg}</div>
        <div style="font-size:12px;color:var(--muted);">Site: ${log.site}</div>
        ${log.mood?`<div style="font-size:12px;margin-top:4px;">Mood: ${log.mood} Energy: ${log.energy}/10</div>`:''}
      </div>`;
    });
  }
  if (!scheduled.length && !dayLogs.length) {
    html = '<div class="empty-state" style="padding:24px 12px;"><i class="fa fa-syringe"></i><p style="font-size:13px;color:var(--muted);margin-top:8px;">No doses on this day</p></div>';
  }
  document.getElementById('cal-day-detail').innerHTML = html;
}
Lume.changeMonth = changeMonth;
Lume.highlightCalendarDay = highlightCalendarDay;
Lume.renderCalendar = renderCalendar;
Lume.selectCalDay = selectCalDay;
})();
