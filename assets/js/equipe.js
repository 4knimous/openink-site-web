document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.section--team .grid--4');
  if (!container) return;

  fetch('/assets/data/equipe.json')
    .then(res => res.json())
    .then(equipe => {
      container.innerHTML = equipe.map(member => `
        <article class="card card--team">
          <div class="card__icon"><img src="${member.icon}" alt="${member.subtitle}" width="48" height="48"></div>
          <div class="card__body">
            <h3 class="card__title">${member.role}</h3>
            <p class="card__subtitle">${member.subtitle}</p>
            <p class="card__desc">${member.description}</p>
            <div class="card__mission"><strong>Mission&nbsp;:</strong> ${member.mission}</div>
          </div>
        </article>
      `).join('');
    });
});
