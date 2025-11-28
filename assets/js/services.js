// assets/js/services.js
// Gère l’affichage dynamique des services sur les pages qui contiennent .services-list[data-services]

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const servicesContainer = document.querySelector('.services-list');
    if (servicesContainer && servicesContainer.dataset.services) {
      // Forcer un chemin absolu pour éviter les problèmes de URLs propres
      let jsonPath = servicesContainer.dataset.services;
      if (!jsonPath.startsWith('/')) {
        jsonPath = '/' + jsonPath;
      }
      fetch(jsonPath)
        .then(r => r.json())
        .then(data => {
          if (Array.isArray(data)) {
            // Vider le container de manière sécurisée
            servicesContainer.textContent = '';
            
            // Créer chaque service de manière sécurisée
            data.forEach((service) => {
              const article = document.createElement('article');
              article.className = 'service-card';
              article.id = service.id;
              
              const title = document.createElement('h3');
              title.textContent = service.title;
              
              const description = document.createElement('p');
              description.textContent = service.description;
              
              const list = document.createElement('ul');
              service.deliverables.forEach((item) => {
                const li = document.createElement('li');
                li.textContent = item;
                list.appendChild(li);
              });
              
              const link = document.createElement('a');
              link.className = 'btn btn--primary';
              link.href = service.url;
              link.textContent = service.cta;
              
              article.appendChild(title);
              article.appendChild(description);
              article.appendChild(list);
              article.appendChild(link);
              
              servicesContainer.appendChild(article);
            });
          }
        });
    }
  });
})();
