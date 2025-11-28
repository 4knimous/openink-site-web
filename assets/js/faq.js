// assets/js/faq.js
// Gère l’injection dynamique de la FAQ sur les pages qui contiennent .section--faq .accordion

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const faqContainer = document.querySelector('.section--faq .accordion');
    if (!faqContainer) return;
    fetch('/assets/data/faq.json')
      .then(r => r.json())
      .then(faqs => {
        faqContainer.textContent = '';
        faqs.forEach(faq => {
          const item = document.createElement('div');
          item.className = 'accordion__item';
          
          const button = document.createElement('button');
          button.className = 'accordion__trigger';
          button.setAttribute('aria-expanded', 'false');
          button.textContent = faq.question;
          
          const content = document.createElement('div');
          content.className = 'accordion__content';
          content.hidden = true;
          
          const paragraph = document.createElement('p');
          paragraph.textContent = faq.answer;
          content.appendChild(paragraph);
          
          item.appendChild(button);
          item.appendChild(content);
          faqContainer.appendChild(item);
        });
      });
  });
})();
