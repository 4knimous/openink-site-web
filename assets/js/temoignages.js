// assets/js/temoignages.js
// Gère le carrousel dynamique des témoignages clients

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const temoignagesSection = document.querySelector('.section--testimonials .grid--3');
    if (!temoignagesSection) return;
    fetch('/assets/data/temoignages.json')
      .then(response => response.json())
      .then(data => {
        if (window.trustedTypes) {
          if (!window._trustedTypesPolicy) {
            window._trustedTypesPolicy = trustedTypes.createPolicy('default', { createHTML: (s) => s });
          }
          temoignagesSection.innerHTML = window._trustedTypesPolicy.createHTML('');
        } else {
          temoignagesSection.innerHTML = '';
        }
        let currentIndex = 0;
        let autoScrollInterval;
        const visibleCount = 3;
        function renderTestimonials() {
          if (window.trustedTypes) {
            temoignagesSection.innerHTML = window._trustedTypesPolicy.createHTML('');
          } else {
            temoignagesSection.innerHTML = '';
          }
          for (let i = 0; i < visibleCount; i++) {
            const idx = (currentIndex + i) % data.length;
            const t = data[idx];
            const card = document.createElement('article');
            card.className = 'card card--testimonial active';
            if (window.trustedTypes) {
              card.innerHTML = window._trustedTypesPolicy.createHTML(`
              <blockquote>
                <p>« ${t.texte} »</p>
              </blockquote>
              <p class="card__author">${t.auteur}, ${t.poste}</p>
              `);
            } else {
              card.innerHTML = `
              <blockquote>
                <p>« ${t.texte} »</p>
              </blockquote>
              <p class="card__author">${t.auteur}, ${t.poste}</p>
              `;
            }
            temoignagesSection.appendChild(card);
          }
        }
        renderTestimonials();
        function startAutoScroll() {
          if (autoScrollInterval) clearInterval(autoScrollInterval);
          autoScrollInterval = setInterval(() => {
            currentIndex = (currentIndex + visibleCount) % data.length;
            renderTestimonials();
          }, 4000);
        }
        startAutoScroll();
        temoignagesSection.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
        temoignagesSection.addEventListener('mouseleave', startAutoScroll);
      });
  });
})();
