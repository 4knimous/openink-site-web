// assets/js/partenaires.js
// Gère le carrousel dynamique des partenaires (clients)

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const partenairesSection = document.querySelector('.grid--partners');
    if (!partenairesSection) return;
    fetch('/assets/data/partenaires.json')
      .then(response => response.json())
      .then(data => {
        if (window.trustedTypes) {
          if (!window._trustedTypesPolicy) {
            window._trustedTypesPolicy = trustedTypes.createPolicy('default', { createHTML: (s) => s });
          }
          partenairesSection.innerHTML = window._trustedTypesPolicy.createHTML('');
        } else {
          partenairesSection.innerHTML = '';
        }
        let currentIndex = 0;
        const visibleCount = 3;
        let autoScrollInterval;
        function renderCarousel(direction = 1) {
          partenairesSection.style.opacity = 0.6;
          setTimeout(() => {
            if (window.trustedTypes) {
              partenairesSection.innerHTML = window._trustedTypesPolicy.createHTML('');
            } else {
              partenairesSection.innerHTML = '';
            }
            for (let i = 0; i < visibleCount; i++) {
              const idx = (currentIndex + i) % data.length;
              const partenaire = data[idx];
              const card = document.createElement('article');
              card.className = 'card--partenaire';
              if (window.trustedTypes) {
                card.innerHTML = window._trustedTypesPolicy.createHTML(`
                <figure class="partenaire-figure">
                  <img src="${partenaire.image}" alt="${partenaire.nom}" loading="lazy" />
                </figure>
                <div class="partenaire-body">
                  <h3>${partenaire.nom}</h3>
                  <p>${partenaire.description}</p>
                </div>
                `);
              } else {
                card.innerHTML = `
                <figure class="partenaire-figure">
                  <img src="${partenaire.image}" alt="${partenaire.nom}" loading="lazy" />
                </figure>
                <div class="partenaire-body">
                  <h3>${partenaire.nom}</h3>
                  <p>${partenaire.description}</p>
                </div>
                `;
              }
              partenairesSection.appendChild(card);
            }
            partenairesSection.style.transition = 'opacity 0.3s';
            partenairesSection.style.opacity = 1;
          }, 120);
        }
        renderCarousel();
        function startAutoScroll() {
          if (autoScrollInterval) clearInterval(autoScrollInterval);
          autoScrollInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % data.length;
            renderCarousel();
          }, 3500);
        }
        startAutoScroll();
        partenairesSection.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
        partenairesSection.addEventListener('mouseleave', startAutoScroll);
        // Flèches dans le container
        const container = partenairesSection.closest('.container');
        if (container) {
          let carouselNav = container.querySelector('.carousel-nav');
          if (!carouselNav) {
            carouselNav = document.createElement('div');
            carouselNav.className = 'carousel-nav';
            if (window.trustedTypes) {
              carouselNav.innerHTML = window._trustedTypesPolicy.createHTML(`
              <button class="carousel-arrow" id="carousel-prev" aria-label="Précédent">&#8592;</button>
              <button class="carousel-arrow" id="carousel-next" aria-label="Suivant">&#8594;</button>
              `);
            } else {
              carouselNav.innerHTML = `
              <button class="carousel-arrow" id="carousel-prev" aria-label="Précédent">&#8592;</button>
              <button class="carousel-arrow" id="carousel-next" aria-label="Suivant">&#8594;</button>
              `;
            }
            container.appendChild(carouselNav);
          }
          const prevBtn = container.querySelector('#carousel-prev');
          const nextBtn = container.querySelector('#carousel-next');
          prevBtn.onclick = () => {
            currentIndex = (currentIndex - 1 + data.length) % data.length;
            renderCarousel(-1);
            startAutoScroll();
          };
          nextBtn.onclick = () => {
            currentIndex = (currentIndex + 1) % data.length;
            renderCarousel(1);
            startAutoScroll();
          };
        }
      });
  });
})();
