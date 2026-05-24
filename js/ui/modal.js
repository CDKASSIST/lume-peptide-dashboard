/** modal */
(function() {
'use strict';
window.Lume = window.Lume || {};

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Click outside to close
document.addEventListener('click', e => {
  document.querySelectorAll('.modal-overlay.open').forEach(m => {
    if (e.target === m) m.classList.remove('open');
  });
});
Lume.openModal = openModal;
Lume.closeModal = closeModal;
})();
