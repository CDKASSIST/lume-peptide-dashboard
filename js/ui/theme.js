/** theme */
(function() {
'use strict';
window.Lume = window.Lume || {};

Lume.darkMode = true;
function toggleDarkMode() {
  Lume.darkMode = !Lume.darkMode;
  document.documentElement.classList.toggle('dark', Lume.darkMode);
  document.documentElement.classList.toggle('light-mode', !Lume.darkMode);
  document.getElementById('theme-icon').className = Lume.darkMode ? 'fa fa-sun' : 'fa fa-moon';
  document.getElementById('theme-label').textContent = Lume.darkMode ? 'Light Mode' : 'Dark Mode';
}
Lume.toggleDarkMode = toggleDarkMode;
})();
