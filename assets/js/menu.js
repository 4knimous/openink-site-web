
// assets/js/menu.js
// Injecte dynamiquement le menu principal à partir de menu.json

document.addEventListener('DOMContentLoaded', function () {
  const menuPath = '/assets/data/menu.json';
  fetch(menuPath)
    .then(r => r.json())
    .then(function (data) {
      if (!Array.isArray(data)) return;

      // Menu principal
      const nav = document.getElementById('navigation');
      if (nav) {
        const ul = nav.querySelector('ul');
        if (ul) {
          ul.setAttribute('role', 'menubar');
          const path = window.location.pathname;
          const needsParent = /\/services\//.test(path) || /\/services\/.+\.html$/.test(path);
          const html = data.map(function (item) {
            let href = item.href;
            // Si le lien est absolu (commence par /), on ne modifie pas
            if (!href.startsWith('/')) {
              if (needsParent && !href.startsWith('../')) {
                href = '../' + href;
              } else if (!needsParent && href.startsWith('../')) {
                href = href.replace(/^\.\//, '').replace(/^\.\.\//, '');
              }
            }
            // Détection de la page active
            let isActive = false;
            const currentPath = window.location.pathname.split('/').pop();
            const hrefClean = href.replace(/^\.\.\//, '').replace(/^\.\//, '').replace(/\/\.html$/, '');
            if (currentPath === hrefClean || currentPath === hrefClean + '.html') {
              isActive = true;
            }
            let classes = item.class ? item.class : '';
            if (isActive) {
              classes += (classes ? ' ' : '') + 'is-active';
            }
            const classAttr = classes ? ` class="${classes}"` : '';
            const activeAttr = isActive ? ' aria-current="page"' : '';
            return `<li role="none"><a href="${href}"${classAttr}${activeAttr} role="menuitem">${item.label}</a></li>`;
          }).join('');
          if (window.trustedTypes) {
            if (!window._trustedTypesPolicy) {
              try {
                window._trustedTypesPolicy = trustedTypes.createPolicy('default', { createHTML: (s) => s });
              } catch (e) {
                window._trustedTypesPolicy = null;
              }
            }
            ul.innerHTML = window._trustedTypesPolicy ? window._trustedTypesPolicy.createHTML(html) : html;
          } else {
            ul.innerHTML = html;
          }
        }
      }

      // Menu secondaire (footer)
      document.querySelectorAll('nav[aria-label="Navigation secondaire"] ul').forEach(ul => {
        const html = data
          .filter(item => !item.class) // On ne met pas le bouton dans le footer
          .map(item => `<li><a href="${item.href}">${item.label}</a></li>`)
          .join('');
        if (window.trustedTypes) {
          if (!window._trustedTypesPolicy) {
            try {
              window._trustedTypesPolicy = trustedTypes.createPolicy('default', { createHTML: (s) => s });
            } catch (e) {
              window._trustedTypesPolicy = trustedTypes.getPolicy ? trustedTypes.getPolicy('default') : null;
            }
          }
          ul.innerHTML = window._trustedTypesPolicy ? window._trustedTypesPolicy.createHTML(html) : html;
        } else {
          ul.innerHTML = html;
        }
      });
    });
});
