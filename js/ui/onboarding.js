/** onboarding */
(function() {
'use strict';
window.Lume = window.Lume || {};

function nextOnboardStep(n) {
  document.querySelectorAll('.onboard-step').forEach(s => s.classList.remove('active'));
  document.getElementById('ob-step-' + n).classList.add('active');
}
function finishOnboarding() {
  Lume.appData.profile.name = document.getElementById('ob-name').value || 'My Wellness Journey';
  Lume.appData.profile.age = parseInt(document.getElementById('ob-age').value) || 28;
  Lume.appData.profile.height = parseFloat(document.getElementById('ob-height').value) || 166;
  Lume.appData.profile.weight = parseFloat(document.getElementById('ob-weight').value) || 65;
  Lume.appData.profile.goal = document.getElementById('ob-goal').value;
  Lume.saveData();
  localStorage.setItem('lume_onboarded', '1');
  document.getElementById('onboarding').style.opacity = '0';
  document.getElementById('onboarding').style.transition = 'opacity 0.6s';
  setTimeout(() => { document.getElementById('onboarding').style.display = 'none'; }, 600);
  Lume.initApp();
  Lume.showToast('✨ Welcome to LUMÉ! Your dashboard is ready.', 'motsc');
}
Lume.nextOnboardStep = nextOnboardStep;
Lume.finishOnboarding = finishOnboarding;
})();
