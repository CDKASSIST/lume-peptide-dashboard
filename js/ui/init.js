/** init */
(function() {
'use strict';
window.Lume = window.Lume || {};

Lume.appInitialized = false;
function initApp() {
  if (Lume.appInitialized) return;
  Lume.appInitialized = true;
  Lume.createParticles();
  Lume.updateGreeting();
  Lume.updateSidebar();
  Lume.renderDashboard();
  Lume.renderCalendar();
  Lume.renderHistory();
  Lume.renderInventory();
  Lume.renderPeptideCards();
  Lume.renderDosingGuide();
  Lume.renderProtocols();
  Lume.initLogForm();
  Lume.bindScheduleLogButtons();
  Lume.updateMetrics();
  Lume.loadMetricsForm();
  Lume.seedScheduleIfNeeded();
  setInterval(Lume.updateGreeting, 60000);
}

function createParticles() {
  const colors = ['#ff4fd8','#ff8fb8','#d633ff','#ff1493'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      opacity:${Math.random()*0.3+0.05};
      animation-duration:${Math.random()*30+20}s;
      animation-delay:${Math.random()*30}s;
    `;
    document.body.appendChild(p);
  }
}

function updateGreeting() {
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('topbar-greeting').textContent = greet + ' Cheral 💕';
  const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
  document.getElementById('topbar-date').textContent = new Date().toLocaleDateString('en-US', opts);
  document.getElementById('today-date-label').textContent = new Date().toLocaleDateString('en-US', opts);
}

function updateSidebar() {
  document.getElementById('sidebar-name').textContent = Lume.appData.profile.name;
  document.getElementById('sidebar-stats').textContent =
    `${Lume.appData.profile.age}y · ${Lume.appData.profile.height}cm · ${Lume.appData.profile.weight}kg`;
  const streak = Lume.calcStreak();
  document.getElementById('sidebar-streak').textContent = streak + (streak === 1 ? ' day' : ' days');
}
Lume.initApp = initApp;
Lume.createParticles = createParticles;
Lume.updateGreeting = updateGreeting;
Lume.updateSidebar = updateSidebar;
})();
