/** peptide-cards */
(function() {
'use strict';
window.Lume = window.Lume || {};

function renderPeptideCards() {
  const el = document.getElementById('peptide-cards');
  if (!el) return;
  let html = '';
  Object.keys(Lume.PEPTIDE_INFO).forEach(p => {
    const info = Lume.PEPTIDE_INFO[p];
    html += `<div class="glass" style="border-left:3px solid ${info.color};">
      <div style="padding:20px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;" onclick="Lume.toggleExpand('peptide-${p}')">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:44px;height:44px;border-radius:14px;background:rgba(${Lume.hexToRgb(info.color)},0.15);display:flex;align-items:center;justify-content:center;font-size:22px;">${info.icon}</div>
          <div>
            <div style="font-size:16px;font-weight:700;color:${info.color};">${info.name}</div>
            <div style="font-size:12px;color:var(--muted);">${info.frequency} · ${info.injType}</div>
          </div>
        </div>
        <i class="fa fa-chevron-down" style="color:var(--muted);transition:transform 0.3s;" id="chevron-${p}"></i>
      </div>
      <div class="expand-content" id="peptide-${p}">
        <div style="padding:0 20px 20px;">
          ${info.beginner ? `
          <div style="padding:14px 16px;margin-bottom:16px;border-radius:14px;background:linear-gradient(135deg,rgba(${Lume.hexToRgb(info.color)},0.15),rgba(${Lume.hexToRgb(info.color)},0.05));border:1px solid rgba(${Lume.hexToRgb(info.color)},0.25);">
            <div style="font-size:11px;font-weight:700;color:${info.color};text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Beginner — start here</div>
            <div style="font-size:14px;font-weight:600;margin-bottom:6px;">Mix: ${info.beginner.waterMl} ml BAC · Inject: ${Lume.formatBeginnerDose(info.beginner)}</div>
            <div style="font-size:12px;color:var(--muted);">${info.beginner.frequency} · ${info.beginner.timing}</div>
            <button class="btn-pink" style="margin-top:12px;padding:8px 14px;font-size:12px;" onclick="event.stopPropagation();Lume.openLogWithPeptide('${p}')">Log beginner dose</button>
          </div>
          ` : ''}
          <p style="font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:16px;">${info.description}</p>
          
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
            <div class="glass" style="padding:12px;">
              <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">Total Vial</div>
              <div style="font-size:15px;font-weight:700;color:${info.color};">${info.totalMg}mg</div>
            </div>
            <div class="glass" style="padding:12px;">
              <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">Reconstitution</div>
              <div style="font-size:15px;font-weight:700;">${info.reconWater}ml BW</div>
            </div>
            <div class="glass" style="padding:12px;">
              <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">Concentration</div>
              <div style="font-size:15px;font-weight:700;">${info.concMcgPerMl >= 1000 ? (info.concMcgPerMl/1000)+'mg/ml' : info.concMcgPerMl+'mcg/ml'}</div>
            </div>
            <div class="glass" style="padding:12px;">
              <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">Timing</div>
              <div style="font-size:13px;font-weight:600;">${info.timing}</div>
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Dosing Guide</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${info.doses.map(d => {
                const unitsDisplay = d.unitsMax ? Lume.formatSyringeUnitsRange(d.units, d.unitsMax) : Lume.formatSyringeUnits(d.units);
                return `<div style="display:flex;justify-content:space-between;padding:8px 12px;background:rgba(${Lume.hexToRgb(info.color)},0.06);border-radius:10px;border:1px solid rgba(${Lume.hexToRgb(info.color)},0.1);">
                <span style="font-size:13px;">${d.label}</span>
                <span style="font-size:13px;font-weight:700;color:${info.color};">${unitsDisplay}</span>
              </div>`;
              }).join('')}
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Benefits</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${info.benefits.map(b => `<span style="padding:4px 10px;background:rgba(${Lume.hexToRgb(info.color)},0.1);color:${info.color};border-radius:20px;font-size:12px;font-weight:500;">${b}</span>`).join('')}</div>
          </div>

          <div style="background:rgba(255,255,255,0.03);border-radius:10px;padding:12px;">
            <div style="font-size:12px;color:var(--muted);"><i class="fa fa-snowflake mr-1" style="color:${info.color};"></i> ${info.storage}</div>
          </div>
        </div>
      </div>
    </div>`;
  });
  el.innerHTML = html;
}

function toggleExpand(id) {
  const el = document.getElementById(id);
  const peptide = id.replace('peptide-', '');
  const chevron = document.getElementById('chevron-' + peptide);
  if (el.classList.contains('open')) {
    el.classList.remove('open');
    if (chevron) chevron.style.transform = 'rotate(0deg)';
  } else {
    el.classList.add('open');
    if (chevron) chevron.style.transform = 'rotate(180deg)';
  }
}
Lume.renderPeptideCards = renderPeptideCards;
Lume.toggleExpand = toggleExpand;
})();
