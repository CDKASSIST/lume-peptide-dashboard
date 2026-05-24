/** search */
(function() {
'use strict';
window.Lume = window.Lume || {};

function globalSearch(q) {
  if (!q || q.length < 2) return;
  const results = Lume.appData.logs.filter(l =>
    (Lume.PEPTIDE_INFO[l.peptide]?.name || '').toLowerCase().includes(q.toLowerCase()) ||
    (l.notes || '').toLowerCase().includes(q.toLowerCase()) ||
    (l.site || '').toLowerCase().includes(q.toLowerCase())
  );
  if (results.length) {
    Lume.showToast(`Found ${results.length} matching log(s)`, 'motsc');
    Lume.showPage('history');
  }
}
Lume.globalSearch = globalSearch;
})();
