/** inventory */
(function() {
'use strict';
window.Lume = window.Lume || {};

function renderInventory() {
  const el = document.getElementById('inventory-cards');
  if (!el) return;
  let html = '';
  Object.keys(Lume.PEPTIDE_INFO).forEach(p => {
    const info = Lume.PEPTIDE_INFO[p];
    const inv = Lume.appData.inventory[p] || { usedMg: 0, reconDate: null };
    const remaining = Math.max(0, info.totalMg - (inv.usedMg || 0));
    const pct = (remaining / info.totalMg) * 100;
    const daysLeft = inv.reconDate ? Math.max(0, 30 - Math.floor((Date.now() - new Date(inv.reconDate)) / 86400000)) : null;
    const warn = pct < 20;

    html += `<div class="glass glass-hover" style="padding:24px;border-top:3px solid ${info.color};">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;">
        <div>
          <div style="font-size:16px;font-weight:700;color:${info.color};">${info.icon} ${info.name}</div>
          <div style="font-size:12px;color:var(--muted);">Total: ${info.totalMg}mg vial</div>
        </div>
        ${warn?`<span style="background:rgba(255,20,147,0.15);color:#ff1493;font-size:11px;font-weight:700;padding:3px 8px;border-radius:20px;border:1px solid rgba(255,20,147,0.25);">⚠️ Low</span>`:''}
      </div>
      
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:13px;font-weight:600;">${remaining.toFixed(2)} mg remaining</span>
          <span style="font-size:13px;color:var(--muted);">${pct.toFixed(0)}%</span>
        </div>
        <div class="vial-bar"><div class="vial-fill" style="width:${pct}%;background:linear-gradient(90deg,${info.color},${info.colorLight});"></div></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
        <div class="glass" style="padding:10px;"><div style="font-size:10px;color:var(--muted);">Used</div><div style="font-size:15px;font-weight:700;color:${info.color};">${(inv.usedMg||0).toFixed(2)}mg</div></div>
        <div class="glass" style="padding:10px;"><div style="font-size:10px;color:var(--muted);">Shelf life</div><div style="font-size:15px;font-weight:700;">${daysLeft !== null ? daysLeft + 'd left' : 'Not mixed'}</div></div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button onclick="Lume.reconstitute('${p}')" class="btn-ghost" style="flex:1;padding:8px;font-size:12px;"><i class="fa fa-flask mr-1"></i> Mark Reconstituted</button>
        <button onclick="Lume.resetVial('${p}')" class="btn-ghost" style="padding:8px 12px;font-size:12px;color:var(--muted);"><i class="fa fa-rotate-right"></i></button>
      </div>
    </div>`;
  });
  el.innerHTML = html;
}

function reconstitute(p) {
  Lume.appData.inventory[p].reconDate = new Date().toISOString();
  Lume.saveData();
  Lume.renderInventory();
  Lume.renderVialMini();
  Lume.showToast(`${Lume.PEPTIDE_INFO[p].icon} ${Lume.PEPTIDE_INFO[p].name} marked as reconstituted!`, 'motsc');
}

function resetVial(p) {
  if (!confirm('Reset vial for ' + Lume.PEPTIDE_INFO[p].name + '? This will clear usage data.')) return;
  Lume.appData.inventory[p] = { usedMg: 0, reconDate: null };
  Lume.saveData();
  Lume.renderInventory();
  Lume.renderVialMini();
  Lume.showToast('Vial reset.', 'ghkcu');
}
Lume.renderInventory = renderInventory;
Lume.reconstitute = reconstitute;
Lume.resetVial = resetVial;
})();
