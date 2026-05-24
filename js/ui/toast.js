/** toast */
(function() {
'use strict';
window.Lume = window.Lume || {};

function showToast(msg, type = 'motsc') {
  const colors = { motsc: '#ff4fd8', ghkcu: '#ff8fb8', cjc: '#d633ff', reta: '#ff1493', error: '#ff6666' };
  const color = colors[type] || '#ff4fd8';
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${color};flex-shrink:0;box-shadow:0 0 8px ${color};"></span> ${msg}`;
  document.getElementById('toast-container').appendChild(toast);
  setTimeout(() => { toast.classList.add('toast-out'); setTimeout(() => toast.remove(), 300); }, 3500);
}
Lume.showToast = showToast;
})();
