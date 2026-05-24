/** history */
(function() {
'use strict';
window.Lume = window.Lume || {};

function renderHistory() {
  let logs = [...Lume.appData.logs].reverse();
  const peptideFilter = document.getElementById('hist-filter-peptide')?.value;
  const fromFilter = document.getElementById('hist-filter-from')?.value;
  const toFilter = document.getElementById('hist-filter-to')?.value;

  if (peptideFilter) logs = logs.filter(l => l.peptide === peptideFilter);
  if (fromFilter) logs = logs.filter(l => l.date >= fromFilter);
  if (toFilter) logs = logs.filter(l => l.date <= toFilter);

  const cnt = document.getElementById('hist-count');
  if (cnt) cnt.textContent = logs.length + ' entries';

  const tbody = document.getElementById('history-tbody');
  if (!tbody) return;

  if (!logs.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--muted);">No injections logged yet. Hit + to log your first!</td></tr>`;
    return;
  }

  tbody.innerHTML = logs.map(log => {
    const info = Lume.PEPTIDE_INFO[log.peptide] || {};
    return `<tr>
      <td>${log.date}<br><span style="color:var(--muted);font-size:11px;">${log.time||'–'}</span></td>
      <td><span class="badge ${info.badge||''}">${info.icon||''} ${info.name||log.peptide}</span></td>
      <td>${Lume.formatLogVolume(log)}</td>
      <td>${log.mcg||'–'}</td>
      <td style="font-size:12px;color:var(--muted);">${log.site}</td>
      <td style="font-size:18px;">${log.mood||'–'}</td>
      <td><div style="display:flex;align-items:center;gap:4px;"><div style="height:4px;width:${(log.energy||0)*10}px;background:#ff4fd8;border-radius:2px;"></div><span style="font-size:12px;color:var(--muted);">${log.energy||'–'}</span></div></td>
      <td style="font-size:11px;color:var(--muted);">${(log.sideEffects||[]).join(', ')||'–'}</td>
      <td>
        <button onclick="Lume.viewLogDetail(${log.id})" style="background:none;border:none;color:#ff8fb8;cursor:pointer;font-size:12px;"><i class="fa fa-eye"></i></button>
        <button onclick="Lume.deleteLog(${log.id})" style="background:none;border:none;color:rgba(255,100,100,0.6);cursor:pointer;font-size:12px;margin-left:6px;"><i class="fa fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}

function clearHistoryFilters() {
  document.getElementById('hist-filter-peptide').value = '';
  document.getElementById('hist-filter-from').value = '';
  document.getElementById('hist-filter-to').value = '';
  Lume.renderHistory();
}

function viewLogDetail(id) {
  const log = Lume.appData.logs.find(l => l.id === id);
  if (!log) return;
  const info = Lume.PEPTIDE_INFO[log.peptide] || {};
  document.getElementById('log-detail-content').innerHTML = `
    <div style="border-left:3px solid ${info.color||'#ff4fd8'};padding-left:14px;margin-bottom:16px;">
      <div style="font-size:20px;font-weight:700;color:${info.color||'#ff4fd8'};">${info.icon||''} ${info.name||log.peptide}</div>
      <div style="font-size:13px;color:var(--muted);">${log.date} at ${log.time||'–'}</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
      <div class="glass" style="padding:12px;"><div style="font-size:11px;color:var(--muted);">Volume</div><div style="font-size:18px;font-weight:700;color:${info.color||'#ff4fd8'};">${Lume.formatLogVolume(log)}</div></div>
      <div class="glass" style="padding:12px;"><div style="font-size:11px;color:var(--muted);">Amount</div><div style="font-size:18px;font-weight:700;">${log.mcg||'–'}</div></div>
      <div class="glass" style="padding:12px;"><div style="font-size:11px;color:var(--muted);">Site</div><div style="font-size:14px;">${log.site}</div></div>
      <div class="glass" style="padding:12px;"><div style="font-size:11px;color:var(--muted);">Mood</div><div style="font-size:24px;">${log.mood||'–'}</div></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;">
      <div class="glass" style="padding:10px;text-align:center;"><div style="font-size:10px;color:var(--muted);">Energy</div><div style="font-size:16px;font-weight:700;color:#ff4fd8;">${log.energy||'–'}/10</div></div>
      <div class="glass" style="padding:10px;text-align:center;"><div style="font-size:10px;color:var(--muted);">Sleep</div><div style="font-size:16px;font-weight:700;color:#d633ff;">${log.sleep||'–'}h</div></div>
      <div class="glass" style="padding:10px;text-align:center;"><div style="font-size:10px;color:var(--muted);">Water</div><div style="font-size:16px;font-weight:700;color:#ff8fb8;">${log.water||'–'}🥤</div></div>
    </div>
    ${log.sideEffects?.length?`<div style="margin-bottom:12px;"><div style="font-size:12px;color:var(--muted);margin-bottom:6px;">Side Effects</div><div style="display:flex;flex-wrap:wrap;gap:5px;">${log.sideEffects.map(s=>`<span class="badge badge-reta">${s}</span>`).join('')}</div></div>`:''}
    ${log.notes?`<div class="glass" style="padding:12px;"><div style="font-size:12px;color:var(--muted);margin-bottom:4px;">Notes</div><div style="font-size:13px;font-style:italic;">"${log.notes}"</div></div>`:''}
  `;
  Lume.openModal('log-detail-modal');
}

function deleteLog(id) {
  if (!confirm('Delete this log entry?')) return;
  Lume.appData.logs = Lume.appData.logs.filter(l => l.id !== id);
  Lume.syncScheduleWithLogs();
  Lume.saveData();
  Lume.renderHistory();
  Lume.renderDashboard();
  Lume.renderCalendar();
  Lume.showToast('Log entry deleted', 'error');
}
Lume.renderHistory = renderHistory;
Lume.clearHistoryFilters = clearHistoryFilters;
Lume.viewLogDetail = viewLogDetail;
Lume.deleteLog = deleteLog;
})();
