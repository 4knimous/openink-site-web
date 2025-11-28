// menu dynamique
fetch('/assets/data/menu.json')
  .then(response => response.json())
  .then(menu => {
    const menuEl = document.getElementById('main-menu');
    if (!menuEl) return;
    const html = menu.map(item => {
      const active = location.pathname.endsWith(item.href) ? 'is-active' : '';
      const extraClass = item.class ? item.class : '';
      return `<li><a href="${item.href}" class="${active} ${extraClass}">${item.label}</a></li>`;
    }).join('');
    if (window.trustedTypes && window.trustedTypes.createPolicy) {
      if (!window._trustedTypesPolicy) {
        window._trustedTypesPolicy = window.trustedTypes.createPolicy('default', { createHTML: (s) => s });
      }
      menuEl.innerHTML = window._trustedTypesPolicy.createHTML(html);
    } else {
      menuEl.innerHTML = html;
    }
  });
// partenaires dynamiques
fetch('/assets/data/partenaires.json')
  .then(response => response.json())
  .then(partners => {
    const container = document.getElementById('partners-list');
    if (!container) return;
    const html = partners.map(partner => `
      <article class="card card--partenaire">
        <figure class="partenaire-figure">
          <img src="${partner.image}" alt="${partner.nom}" width="180" height="180" />
        </figure>
        <div class="partenaire-body">
          <h3>${partner.nom}</h3>
          <p>${partner.type}</p>
          <p style="font-size:0.95rem;color:#a0a0a0;">${partner.description}</p>
        </div>
      </article>
    `).join('');
    if (window.trustedTypes && window.trustedTypes.createPolicy) {
      if (!window._trustedTypesPolicy) {
        window._trustedTypesPolicy = window.trustedTypes.createPolicy('default', { createHTML: (s) => s });
      }
      container.innerHTML = window._trustedTypesPolicy.createHTML(html);
    } else {
      container.innerHTML = html;
    }
  });
