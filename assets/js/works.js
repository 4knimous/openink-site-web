(async function () {
  const grid = document.getElementById('works-grid');
  const filtersForm = document.getElementById('works-filters');
  const emptyState = document.querySelector('.empty-state');

  if (!grid) return;

  const fetchWorks = async () => {
    try {
      const response = await fetch(grid.dataset.works || '/assets/data/works.json');
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } catch (error) {
      console.error('Impossible de charger les projets', error);
      return [];
    }
  };

  const data = await fetchWorks();

  const labels = {
    branding: 'Branding',
    design: 'Design',
    web: 'Web',
    strategie: 'Stratégie',
    contenu: 'Contenu'
  };

  let currentIndex = 0;
  let currentItems = [];
  let allItems = [];

  // Création du bouton charger plus
  const loadMoreBtn = document.createElement('button');
  loadMoreBtn.textContent = 'Charger plus';
  loadMoreBtn.className = 'btn btn--secondary';
  loadMoreBtn.style.display = 'block';
  loadMoreBtn.style.margin = '2rem auto';

  const render = (items, reset = false) => {
    if (!Array.isArray(items)) return;
    if (!items.length) {
      // Suppression manuelle des enfants du grid
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      if (emptyState) emptyState.hidden = false;
      loadMoreBtn.remove();
      return;
    }
    if (reset) {
      currentIndex = 0;
      allItems = items;
      // Suppression manuelle des enfants du grid
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      // Crée une seule works-row
      const row = document.createElement('div');
      row.className = 'works-row';
      grid.appendChild(row);
    }
    // Ajoute 3 nouvelles cartes dans la works-row existante
    const nextItems = allItems.slice(currentIndex, currentIndex + 3);
    if (nextItems.length) {
      const row = grid.querySelector('.works-row');
      nextItems.forEach(work => {
        const card = document.createElement('article');
        card.className = 'card card--work';
        card.setAttribute('data-services', work.services.join(','));

        // Création du lien principal
        const link = document.createElement('a');
        link.href = work.url;

        // Figure et image
        const figure = document.createElement('figure');
        const img = document.createElement('img');
        img.src = work.thumbnail;
        img.alt = work.title;
        img.width = 400;
        img.height = 300;
        img.loading = 'lazy';
        figure.appendChild(img);
        link.appendChild(figure);

        // Body de la carte
        const body = document.createElement('div');
        body.className = 'card__body';

        const h3 = document.createElement('h3');
        h3.textContent = work.title;
        body.appendChild(h3);

        const p = document.createElement('p');
        p.textContent = work.excerpt;
        body.appendChild(p);

        // Liste des badges
        const ul = document.createElement('ul');
        ul.className = 'badge-list';
        work.services.forEach(service => {
          const li = document.createElement('li');
          const span = document.createElement('span');
          span.className = 'badge';
          span.textContent = labels[service] || service;
          li.appendChild(span);
          ul.appendChild(li);
        });
        body.appendChild(ul);

        link.appendChild(body);
        card.appendChild(link);
        row.appendChild(card);
      });
      currentIndex += nextItems.length;
    }
    // Affiche ou masque le bouton charger plus
    if (currentIndex < allItems.length) {
      grid.parentNode.appendChild(loadMoreBtn);
      loadMoreBtn.style.display = 'block';
    } else {
      loadMoreBtn.style.display = 'none';
    }
    if (emptyState) emptyState.hidden = true;
  };

  loadMoreBtn.addEventListener('click', () => {
    render(allItems);
  });

  const getFilters = () => {
    const formData = new FormData(filtersForm || undefined);
    return {
      service: formData.get('service') || 'all',
      sector: formData.get('sector') || 'all',
      year: formData.get('year') || 'all',
      search: (formData.get('search') || '').toString().trim().toLowerCase()
    };
  };

  const applyFilters = () => {
    const { service, sector, year, search } = getFilters();
    const filtered = data.filter((work) => {
      const matchService = service === 'all' || work.services.includes(service);
      const matchSector = sector === 'all' || work.sector === sector;
      const matchYear = year === 'all' || String(work.year) === String(year);
      const matchSearch = !search || work.title.toLowerCase().includes(search) || work.excerpt.toLowerCase().includes(search);
      return matchService && matchSector && matchYear && matchSearch;
    });
    render(filtered, true);
  };

  if (filtersForm) {
    filtersForm.addEventListener('input', applyFilters);
    filtersForm.addEventListener('submit', (event) => event.preventDefault());
  }

  render(data, true);
})();
