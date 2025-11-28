(function () {
  if (!('IntersectionObserver' in window)) {
    return;
  }

  const elements = document.querySelectorAll('[data-lazy], img[loading="lazy"], video[loading="lazy"]');
  const reveal = (entry) => {
    const el = entry.target;
    el.classList.add('is-visible');
    if (el.dataset.src) {
      el.src = el.dataset.src;
      delete el.dataset.src;
    }
    if (el.dataset.srcset) {
      el.srcset = el.dataset.srcset;
      delete el.dataset.srcset;
    }
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry);
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '100px 0px',
    threshold: 0.15
  });

  elements.forEach((el) => observer.observe(el));
})();
