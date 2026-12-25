(() => {
  const mobile = matchMedia('(max-width: 1199px)').matches;
  const photo = document.querySelector(mobile
    ? '#app .figma-hero-photo'
    : '#figma-desktop [data-node-id="141:233"] > img');
  if (!photo || photo.parentElement.querySelector('.franmer-hero-video')) return;

  const video = document.createElement('video');
  video.className = 'franmer-hero-video';
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  photo.after(video);

  let inView = true;
  const play = () => {
    if (!video.src || document.hidden || !inView || video.error) return;
    video.play().catch(() => {
      // The photograph remains visible if the browser blocks autoplay.
    });
  };
  const reveal = () => {
    if (!video.paused && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      video.classList.add('is-playing');
    }
  };
  video.addEventListener('playing', () => {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal);
    else requestAnimationFrame(() => requestAnimationFrame(reveal));
  });
  video.addEventListener('canplay', play);
  video.addEventListener('error', () => video.classList.remove('is-playing'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else play();
  });
  document.addEventListener('pointerdown', play, { once: true, passive: true });
  document.addEventListener('keydown', play, { once: true });
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    if (inView) play();
    else video.pause();
  }, { rootMargin: '100px' }).observe(photo.parentElement);

  const load = async () => {
    try { await photo.decode(); } catch { /* Keep the existing image fallback. */ }
    // Let the high-priority photograph paint before downloading the video.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      video.src = mobile
        ? 'assets/hero-video-mobile-20261225.mp4'
        : 'assets/hero-video-desktop-20261225.mp4';
      video.load();
      play();
    }));
  };
  load();
})();
