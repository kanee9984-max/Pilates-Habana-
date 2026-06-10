// =========================================================
// Vedado Pilates — interactions
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Reveal-on-scroll
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  }

  // Breathing cue, synced loosely with the 8s dial animation
  // (4s "Inhala" growth, 4s "Exhala" contraction)
  const cue = document.getElementById('breathCue');
  if (cue && !prefersReducedMotion) {
    const messages = ['Inhala', 'Exhala'];
    let i = 0;
    cue.textContent = messages[i];

    setInterval(() => {
      cue.style.opacity = '0';
      setTimeout(() => {
        i = (i + 1) % messages.length;
        cue.textContent = messages[i];
        cue.style.opacity = '1';
      }, 400);
    }, 4000);
  } else if (cue) {
    cue.textContent = 'Inhala · Exhala';
  }

});
