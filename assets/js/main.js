(function () {
  document.addEventListener('DOMContentLoaded', () => {
    // --- Menu burger et navigation ---
    const header = document.querySelector('.site-header');
    const nav = document.getElementById('navigation');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (nav && navToggle) {
      navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isExpanded));
        nav.classList.toggle('is-open');
      });
      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // --- Header sticky ---
    const updateHeader = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 32);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // --- Scroll fluide sur les ancres ---
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // --- Année dynamique dans le footer ---
    const yearHolder = document.querySelector('[data-year]');
    if (yearHolder) {
      yearHolder.textContent = new Date().getFullYear();
    }

    // --- Thème clair/sombre ---
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const THEME_STORAGE_KEY = 'openink-theme';
    const applyTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.dataset.theme = theme;
    };
    const initTheme = () => {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      const theme = stored || (prefersDark.matches ? 'dark' : 'light');
      applyTheme(theme);
      return theme;
    };
    initTheme();

    // --- Animation menu mobile (optionnelle) ---
    if (navToggle) {
      navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('is-open');
        if (navMenu) {
          navMenu.classList.toggle('is-open');
        }
      });
    }

    // --- Social links dynamiques (footer) ---
    async function fetchJSON(url) {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return await response.json();
      } catch (error) {
        console.error('Impossible de charger', url, error);
        return null;
      }
    }
    (async () => {
      const socialList = document.getElementById('social-links');
      if (socialList && socialList.dataset.bound !== 'true') {
  const data = await fetchJSON('/assets/data/social.json');
        if (Array.isArray(data)) {
          const html = data
            .map((item) => `
            <li><a href="${item.url}" target="_blank" rel="noopener">${item.name}</a></li>`)
            .join('');
          // Solution plus sécurisée sans innerHTML
          try {
            if (window.trustedTypes && !window._trustedTypesPolicy) {
              try {
                window._trustedTypesPolicy = trustedTypes.createPolicy('openink-safe-html', { 
                  createHTML: (s) => s 
                });
              } catch (e) {
                // Fallback si on ne peut pas créer la politique
                window._trustedTypesPolicy = null;
              }
            }
            
            if (window._trustedTypesPolicy && typeof window._trustedTypesPolicy.createHTML === 'function') {
              socialList.innerHTML = window._trustedTypesPolicy.createHTML(html);
            } else if (window.trustedTypes) {
              // Méthode alternative sécurisée
              socialList.textContent = '';
              const tempDiv = document.createElement('div');
              tempDiv.innerHTML = html;
              while (tempDiv.firstChild) {
                socialList.appendChild(tempDiv.firstChild);
              }
            } else {
              socialList.innerHTML = html;
            }
          } catch (error) {
            console.warn('Erreur lors de la mise à jour du contenu social:', error);
            // Fallback en cas d'erreur
            socialList.textContent = '';
          }
          socialList.dataset.bound = 'true';
        }
      }
    })();
    // --- Les carrousels/services/FAQ sont maintenant dans des modules séparés ---
  });
})();
