// Galerie interactive avec navigation et lightbox

document.addEventListener('DOMContentLoaded', function () {
  const gallery = document.getElementById('gallery');
  const images = gallery.querySelectorAll('.gallery__item');
  const left = gallery.querySelector('.gallery__arrow--left');
  const right = gallery.querySelector('.gallery__arrow--right');
  const dots = gallery.querySelectorAll('.gallery__dot');
  let current = 0;

  function showImage(idx) {
    images.forEach((fig, i) => {
      fig.style.display = i === idx ? 'block' : 'none';
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === idx);
    });
    current = idx;
  }
  left.addEventListener('click', () => {
    showImage((current - 1 + images.length) % images.length);
  });
  right.addEventListener('click', () => {
    showImage((current + 1) % images.length);
  });
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showImage(Number(dot.dataset.index));
    });
  });
  showImage(0);

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox__img');
  const lightboxCaption = lightbox.querySelector('.lightbox__caption');
  const closeBtn = lightbox.querySelector('.lightbox__close');
  images.forEach((fig, i) => {
    fig.querySelector('img').addEventListener('click', () => {
      lightboxImg.src = fig.querySelector('img').src;
      lightboxCaption.textContent = fig.querySelector('figcaption').textContent;
      lightbox.hidden = false;
      lightbox.focus();
    });
  });
  closeBtn.addEventListener('click', () => {
    lightbox.hidden = true;
  });
  lightbox.addEventListener('keydown', e => {
    if (e.key === 'Escape') lightbox.hidden = true;
  });
});
