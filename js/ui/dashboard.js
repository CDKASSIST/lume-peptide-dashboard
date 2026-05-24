/** dashboard */
(function() {
'use strict';
window.Lume = window.Lume || {};

function renderDashboard() {
  const lastLog = Lume.getLastLog();
  // Stats
  const weight = Lume.getLatestWeight();
  document.getElementById('stat-weight').textContent = weight ? weight.toFixed(1) : Lume.appData.profile.weight.toFixed(1);
  const weekChange = Lume.getWeekWeightChange();
  document.getElementById('stat-weight-change').textContent = (weekChange >= 0 ? '+' : '') + weekChange.toFixed(1) + ' this week';
  document.getElementById('stat-weekly-inj').textContent = Lume.getWeeklyInjCount();
  const streak = Lume.calcStreak();
  document.getElementById('stat-streak').textContent = streak;
  document.getElementById('stat-adherence').textContent = Lume.calcWeeklyAdherence() + '%';
  if (lastLog) {
    document.getElementById('stat-water').textContent = lastLog.water || '–';
    document.getElementById('stat-sleep').textContent = lastLog.sleep || '–';
  }
  // Sidebar
  document.getElementById('sidebar-streak').textContent = streak + (streak===1?' day':' days');

  // Adherence rings
  Lume.updateRings();

  // Today's checklist
  Lume.renderTodayChecklist();

  // Upcoming schedule calendar
  Lume.renderDashboardSchedule();

  // Timeline
  Lume.renderTimeline();

  // Vial mini
  Lume.renderVialMini();

  // Notification badge
  const missed = Lume.getMissedDays();
  const badge = document.getElementById('notif-badge');
  if (badge) badge.style.display = missed > 0 ? 'block' : 'none';
}

function updateRings() {
  const peptides = ['motsc','ghkcu','cjc','reta'];
  peptides.forEach(p => {
    const target = p === 'cjc' ? 14 : p === 'reta' ? 1 : 5; // injections per week target
    const actual = Lume.getWeeklyInjByPeptide(p);
    const pct = Math.min(100, Math.round((actual / target) * 100));
    const circle = document.getElementById('ring-' + p);
    const lbl = document.getElementById('ring-' + p + '-pct');
    if (circle) {
      const circ = 2 * Math.PI * 28;
      circle.style.strokeDashoffset = circ - (circ * pct / 100);
    }
    if (lbl) lbl.textContent = pct + '%';
  });
}

function renderTodayChecklist() {
  const el = document.getElementById('today-checklist');
  const today = Lume.formatDate(new Date());
  const scheduled = Lume.getPendingScheduledForDate(today);
  if (!scheduled.length) {
    const allToday = Lume.getScheduledForDate(today);
    el.innerHTML = allToday.length
      ? '<div style="font-size:13px;color:var(--muted);padding:8px 0;">All of today\'s doses are logged ✓</div>'
      : '<div style="font-size:13px;color:var(--muted);padding:8px 0;">No doses scheduled for today.</div>';
    return;
  }
  el.innerHTML = scheduled.map(sd => Lume.renderScheduleDoseRow(sd, false)).join('');
}

function renderTimeline() {
  const el = document.getElementById('timeline-container');
  const recent = [...Lume.appData.logs].reverse().slice(0, 10);
  if (!recent.length) {
    el.innerHTML = '<div class="empty-state"><i class="fa fa-syringe"></i><p style="font-size:13px;color:var(--muted);margin-top:10px;">No injections logged yet</p></div>';
    return;
  }
  let html = '';
  recent.forEach((log, i) => {
    const info = Lume.PEPTIDE_INFO[log.peptide];
    if (!info) return;
    html += `<div style="display:flex;gap:12px;margin-bottom:${i<recent.length-1?'12px':'0'};">
      <div style="display:flex;flex-direction:column;align-items:center;">
        <div class="timeline-dot" style="background:${info.color};box-shadow:0 0 8px ${info.color}66;"></div>
        ${i<recent.length-1?'<div class="timeline-line"></div>':''}
      </div>
      <div style="flex:1;padding-bottom:${i<recent.length-1?'12px':'0'};">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">
          <span style="font-size:13px;font-weight:600;color:${info.color};">${info.icon} ${info.name}</span>
        </div>
        <div style="font-size:12px;color:var(--muted);">${log.date} · ${log.time || '–'} · ${Lume.formatLogVolume(log)} · ${log.site}</div>
        ${log.notes?`<div style="font-size:12px;color:var(--muted);font-style:italic;margin-top:2px;">"${log.notes}"</div>`:''}
      </div>
    </div>`;
  });
  el.innerHTML = html;
}

function renderVialMini() {
  const el = document.getElementById('vial-mini');
  let html = '';
  Object.keys(Lume.PEPTIDE_INFO).forEach(p => {
    const info = Lume.PEPTIDE_INFO[p];
    const inv = Lume.appData.inventory[p] || { usedMg: 0 };
    const remaining = Math.max(0, info.totalMg - (inv.usedMg || 0));
    const pct = (remaining / info.totalMg) * 100;
    html += `<div>
      <div style="display:flex;justify-content:space-between;margin-bottom:5px;">
        <span style="font-size:12px;font-weight:600;color:${info.color};">${info.icon} ${info.name}</span>
        <span style="font-size:12px;color:var(--muted);">${remaining.toFixed(1)}/${info.totalMg}mg</span>
      </div>
      <div class="vial-bar"><div class="vial-fill" style="width:${pct}%;background:linear-gradient(90deg,${info.color},${info.colorLight});"></div></div>
    </div>`;
  });
  el.innerHTML = html;
}

function renderDashWeightChart() {
  Lume.destroyChart('dash-weight-chart');
  const ctx = document.getElementById('dash-weight-chart');
  if (!ctx) return;
  const data = Lume.getWeightData(14);
  Lume.chartInstances['dash-weight-chart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [{
        data: data.values,
        borderColor: '#ff4fd8',
        backgroundColor: 'rgba(255,79,216,0.08)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#ff4fd8',
        pointRadius: 4,
        pointHoverRadius: 6,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9985a8', font: { size: 10 } }, beginAtZero: false }
      }
    }
  });
}
Lume.renderDashboard = renderDashboard;
Lume.updateRings = updateRings;
Lume.renderTodayChecklist = renderTodayChecklist;
Lume.renderTimeline = renderTimeline;
Lume.renderVialMini = renderVialMini;
Lume.renderDashWeightChart = renderDashWeightChart;
})();
