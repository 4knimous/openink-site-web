(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const ENDPOINT = 'https://formspree.io/f/your-endpoint';

  const fields = {
    nom: {
      el: form.querySelector('#nom'),
      error: form.querySelector('[data-error="nom"]'),
      validate: (value) => value.trim().length >= 2
    },
    email: {
      el: form.querySelector('#email'),
      error: form.querySelector('[data-error="email"]'),
      validate: (value) => /.+@.+\..+/.test(value)
    },
    message: {
      el: form.querySelector('#message'),
      error: form.querySelector('[data-error="message"]'),
      validate: (value) => value.trim().length >= 10
    }
  };

  const successMessage = form.querySelector('[data-success]');

  const setError = (field, message) => {
    const { error, el } = field;
    if (error) {
      error.textContent = message || '';
      error.classList.toggle('is-error', Boolean(message));
    }
    if (el) {
      el.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  };

  const validateField = (field) => {
    if (!field || !field.validate || !field.el) return true;
    const value = field.el.value;
    const isValid = field.validate(value);
    setError(field, isValid ? '' : 'Merci de vérifier ce champ.');
    return isValid;
  };

  Object.values(fields).forEach((field) => {
    if (!field?.el) return;
    field.el.addEventListener('blur', () => validateField(field));
  });

  form.addEventListener('submit', async (event) => {
    let isFormValid = true;
    Object.values(fields).forEach((field) => {
      if (!validateField(field)) {
        isFormValid = false;
      }
    });
    if (!isFormValid) {
      event.preventDefault();
      return;
    }
    // Laisse le formulaire s’envoyer normalement (rechargement classique)
  });
})();
