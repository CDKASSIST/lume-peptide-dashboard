/** confetti */
(function() {
'use strict';
window.Lume = window.Lume || {};

function confetti() {
  const colors = ['#ff4fd8','#ff8fb8','#d633ff','#ff1493','#ffb3cc','#e566ff'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left:${Math.random()*100}vw;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*2+2}s;
      animation-delay:${Math.random()*0.5}s;
      transform:rotate(${Math.random()*360}deg);
      border-radius:${Math.random()>0.5?'50%':'2px'};
    `;
    document.getElementById('confetti-container').appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}
Lume.confetti = confetti;
})();
