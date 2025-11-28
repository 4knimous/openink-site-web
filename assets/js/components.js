(function () {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.accordion__trigger');
    if (trigger) {
      const item = trigger.parentElement;
      const content = item.querySelector('.accordion__content');
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (content) {
        content.hidden = expanded;
      }
    }

    const modalOpen = event.target.closest('[data-modal-open]');
    if (modalOpen) {
      const targetId = modalOpen.getAttribute('data-modal-open');
      const modal = document.getElementById(targetId);
      if (modal) {
        modal.hidden = false;
        modal.dataset.active = 'true';
        modal.querySelector('[data-modal-close]')?.focus();
      }
    }

    if (event.target.matches('[data-modal-close]') || event.target.matches('.modal')) {
      const modal = event.target.closest('.modal');
      if (modal) {
        modal.hidden = true;
        modal.dataset.active = 'false';
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal[data-active="true"]').forEach((modal) => {
        modal.hidden = true;
        modal.dataset.active = 'false';
      });
    }
  });

  const carousels = document.querySelectorAll('[data-component="carousel"]');
  carousels.forEach((carousel) => {
    const list = carousel.querySelector('.logo-carousel__list');
    if (!list) return;
    const items = Array.from(list.children);
    let index = 0;

    const update = () => {
      const itemWidth = (items[0]?.offsetWidth || 0) + 32;
      const offset = -(index * itemWidth);
      list.style.transform = `translateX(${offset}px)`;
    };

    const next = () => {
      index = (index + 1) % items.length;
      update();
    };

    const prev = () => {
      index = (index - 1 + items.length) % items.length;
      update();
    };

    carousel.querySelectorAll('[data-direction="next"]').forEach((btn) => btn.addEventListener('click', next));
    carousel.querySelectorAll('[data-direction="prev"]').forEach((btn) => btn.addEventListener('click', prev));

    let autoPlay = setInterval(next, 5000);
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carousel.addEventListener('mouseleave', () => {
      autoPlay = setInterval(next, 5000);
    });

    window.addEventListener('resize', update);
    update();
  });
})();
