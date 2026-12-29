(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const root = document.querySelector('#main') || document.querySelector('.main-container');
  if (!root) return;
  const cards = '.center-card,.activity-card,.info-card,.ep-card-box,.tjd-card,.quraniyat-publication-card,.akhlaq-publication-card,.semiramis-publication-card';
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('tdp-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: .07, rootMargin: '0px 0px 55px 0px' });
  let queued = false;
  function scan() {
    let order = 0;
    root.querySelectorAll('h1,h2,h3,' + cards + ',.elementor-widget-image,.elementor-widget-text-editor').forEach(el => {
      if (el.classList.contains('tdp-reveal') || el.matches('.tj-motion-item') ||
          el.closest('#tj-home-hero,.swiper-slide:not(.swiper-slide-active),[role="dialog"],.center-modal,.tdp-reveal') ||
          !el.getClientRects().length) return;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return;
      el.classList.add('tdp-reveal');
      if (el.matches('h1,h2,h3')) el.classList.add('tdp-heading');
      el.style.setProperty('--tdp-delay', ((order++ % 4) * 105) + 'ms');
      observer.observe(el);
    });
    root.querySelectorAll(cards).forEach(el => {
      el.classList.add('tdp-card');
      el.querySelectorAll('img').forEach(img => img.classList.add('tdp-image'));
    });
    root.querySelectorAll('button,.elementor-button,.btn-primary').forEach(el => el.classList.add('tdp-button'));
  }
  scan();
  new MutationObserver(() => {
    if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scan(); }); }
  }).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
})();
