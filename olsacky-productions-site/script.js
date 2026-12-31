document.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash');
  const mainSite = document.getElementById('main-site');
  const enterBtn = document.getElementById('enter-btn');

  enterBtn.addEventListener('click', () => {
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      mainSite.classList.remove('hidden');
      // Smooth scroll to top of main
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  });

  // Optional: allow Enter key to enter
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && splash.style.display !== 'none') {
      enterBtn.click();
    }
  });
});
