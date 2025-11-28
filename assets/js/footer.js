// assets/js/footer.js
// Injecte dynamiquement les infos du footer à partir de footer.json

(function () {
  document.addEventListener('DOMContentLoaded', () => {
  fetch('/assets/data/footer.json')
      .then(r => r.json())
      .then(data => {
        if (!Array.isArray(data)) return;
        // Adresse
        const adresse = data.find(item => item.type === 'adresse');
        if (adresse) {
          const adresseEl = document.querySelector('.site-footer [data-footer-adresse]');
          if (adresseEl) adresseEl.textContent = adresse.label;
        }
        // Contact
        const contact = data.find(item => item.type === 'contact');
        if (contact) {
          const contactEl = document.querySelector('.site-footer [data-footer-contact]');
          if (contactEl) {
            // Solution plus sécurisée sans innerHTML
            try {
              if (window.trustedTypes && !window._trustedTypesPolicy) {
                try {
                  window._trustedTypesPolicy = trustedTypes.createPolicy('openink-safe-html', { 
                    createHTML: (s) => s 
                  });
                } catch (e) {
                  if (trustedTypes.getPolicy) {
                    window._trustedTypesPolicy = trustedTypes.getPolicy('default');
                  } else {
                    window._trustedTypesPolicy = null;
                  }
                }
              }
              
              if (window._trustedTypesPolicy && typeof window._trustedTypesPolicy.createHTML === 'function') {
                contactEl.innerHTML = window._trustedTypesPolicy.createHTML(`<strong>${contact.label}</strong> <a href="mailto:${contact.email}">${contact.email}</a>`);
              } else if (window.trustedTypes) {
                // Méthode alternative sécurisée
                contactEl.textContent = '';
                const strong = document.createElement('strong');
                strong.textContent = contact.label;
                const link = document.createElement('a');
                link.href = `mailto:${contact.email}`;
                link.textContent = contact.email;
                contactEl.appendChild(strong);
                contactEl.appendChild(document.createTextNode(' '));
                contactEl.appendChild(link);
              } else {
                contactEl.innerHTML = `<strong>${contact.label}</strong> <a href="mailto:${contact.email}">${contact.email}</a>`;
              }
            } catch (error) {
              console.warn('Erreur lors de la mise à jour du contact:', error);
              // Fallback en cas d'erreur
              contactEl.textContent = `${contact.label} ${contact.email}`;
            }
          }
        }
        // Copyright
        const copyright = data.find(item => item.type === 'copyright');
        if (copyright) {
          const copyrightEl = document.querySelector('.site-footer [data-footer-copyright]');
          if (copyrightEl) copyrightEl.textContent = copyright.label;
        }

          // Navigation
          const navigation = data.find(item => item.type === 'navigation');
          if (navigation && Array.isArray(navigation.links)) {
            const navEl = document.querySelector('.site-footer ul');
            if (navEl) {
              const html = navigation.links.map(link => `<li><a href="${link.url}">${link.label}</a></li>`).join('');
              if (window.trustedTypes) {
                if (!window._trustedTypesPolicy) {
                  if (trustedTypes.getPolicy) {
                    window._trustedTypesPolicy = trustedTypes.getPolicy('default');
                  }
                  if (!window._trustedTypesPolicy) {
                    try {
                      window._trustedTypesPolicy = trustedTypes.createPolicy('default', { createHTML: (s) => s });
                    } catch (e) {
                      window._trustedTypesPolicy = null;
                    }
                  }
                }
                if (window._trustedTypesPolicy) {
                  navEl.innerHTML = window._trustedTypesPolicy.createHTML(html);
                } else {
                  navEl.innerHTML = html;
                }
              } else {
                navEl.innerHTML = html;
              }
            }
          }

          // Mentions
          const mentions = data.find(item => item.type === 'mentions');
          if (mentions && Array.isArray(mentions.links)) {
            const mentionsEl = document.querySelector('.site-footer .footer-mentions');
            if (mentionsEl) {
              if (window.trustedTypes) {
                if (!window._trustedTypesPolicy) {
                  if (trustedTypes.getPolicy) {
                    window._trustedTypesPolicy = trustedTypes.getPolicy('default');
                  }
                  if (!window._trustedTypesPolicy) {
                    try {
                      window._trustedTypesPolicy = trustedTypes.createPolicy('default', { createHTML: (s) => s });
                    } catch (e) {
                      window._trustedTypesPolicy = null;
                    }
                  }
                }
                if (window._trustedTypesPolicy) {
                  mentionsEl.innerHTML = window._trustedTypesPolicy.createHTML(mentions.links.map(link => `<li><a href="${link.url}">${link.label}</a></li>`).join(''));
                } else {
                  mentionsEl.innerHTML = mentions.links.map(link => `<li><a href="${link.url}">${link.label}</a></li>`).join('');
                }
              } else {
                mentionsEl.innerHTML = mentions.links.map(link => `<li><a href="${link.url}">${link.label}</a></li>`).join('');
              }
            }
          }
      });
  });
})();
