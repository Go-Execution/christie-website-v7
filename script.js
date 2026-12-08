const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const nav = document.querySelector('[data-nav]');
const dialog = document.querySelector('[data-story-dialog]');

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 36);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
  document.body.style.overflow = '';
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.querySelector('[data-story-button]')?.addEventListener('click', () => dialog?.showModal());
document.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const heroVideo = document.querySelector('[data-hero-video]');
const videoPlayButton = document.querySelector('[data-video-play]');
const videoMuteButton = document.querySelector('[data-video-mute]');

if (heroVideo && videoPlayButton && videoMuteButton) {
  const updateVideoControls = () => {
    videoPlayButton.textContent = heroVideo.paused ? 'Play' : 'Pause';
    videoPlayButton.setAttribute('aria-label', heroVideo.paused ? 'Play video' : 'Pause video');
    videoMuteButton.textContent = heroVideo.muted ? 'Sound on' : 'Sound off';
    videoMuteButton.setAttribute('aria-label', heroVideo.muted ? 'Turn sound on' : 'Turn sound off');
    videoMuteButton.setAttribute('aria-pressed', String(!heroVideo.muted));
  };

  heroVideo.addEventListener('play', updateVideoControls);
  heroVideo.addEventListener('pause', updateVideoControls);
  videoPlayButton.addEventListener('click', async () => {
    if (heroVideo.paused) {
      try { await heroVideo.play(); } catch { /* Keep the poster visible if playback is unavailable. */ }
    } else {
      heroVideo.pause();
    }
    updateVideoControls();
  });
  videoMuteButton.addEventListener('click', () => {
    heroVideo.muted = !heroVideo.muted;
    updateVideoControls();
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.pause();
  } else {
    heroVideo.play().catch(updateVideoControls);
  }
  updateVideoControls();
}
