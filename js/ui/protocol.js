/** protocol */
(function() {
'use strict';
window.Lume = window.Lume || {};

function saveProtocol() {
  const name = document.getElementById('proto-name').value;
  if (!name) { Lume.showToast('Enter a protocol name', 'error'); return; }
  const peptides = [...document.querySelectorAll('#proto-peptide-list input:checked')].map(c => c.value);
  const proto = {
    id: Date.now(),
    name,
    start: document.getElementById('proto-start').value,
    end: document.getElementById('proto-end').value,
    peptides,
    notes: document.getElementById('proto-notes').value,
    createdAt: new Date().toISOString()
  };
  Lume.appData.protocols.push(proto);
  Lume.saveData();
  Lume.renderProtocols();
  document.getElementById('proto-name').value = '';
  document.getElementById('proto-notes').value = '';
  Lume.showToast('Protocol saved! 📋', 'motsc');
}

function renderProtocols() {
  const el = document.getElementById('protocol-list');
  if (!el) return;
  if (!Lume.appData.protocols.length) {
    el.innerHTML = '<div class="empty-state"><i class="fa fa-clipboard-list"></i><p style="font-size:13px;color:var(--muted);margin-top:10px;">No protocols yet</p></div>';
    return;
  }
  el.innerHTML = [...Lume.appData.protocols].reverse().map(p => `
    <div class="glass" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
        <div style="font-size:14px;font-weight:700;">${p.name}</div>
        <button onclick="Lume.deleteProtocol(${p.id})" style="background:none;border:none;color:rgba(255,100,100,0.6);cursor:pointer;"><i class="fa fa-trash"></i></button>
      </div>
      <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">${p.start||'–'} → ${p.end||'–'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px;">
        ${p.peptides.map(pet => `<span class="badge ${Lume.PEPTIDE_INFO[pet]?.badge||''}">${Lume.PEPTIDE_INFO[pet]?.icon||''} ${Lume.PEPTIDE_INFO[pet]?.name||pet}</span>`).join('')}
      </div>
      ${p.notes?`<div style="font-size:12px;color:var(--muted);margin-top:8px;font-style:italic;">${p.notes}</div>`:''}
    </div>
  `).join('');
}

function deleteProtocol(id) {
  Lume.appData.protocols = Lume.appData.protocols.filter(p => p.id !== id);
  Lume.saveData();
  Lume.renderProtocols();
}
Lume.saveProtocol = saveProtocol;
Lume.renderProtocols = renderProtocols;
Lume.deleteProtocol = deleteProtocol;
})();
