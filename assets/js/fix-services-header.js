// fix-services-header.js
// Corrige le lien du logo et assure l'import du menu dynamique pour les pages du dossier /services

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // Corrige le lien du logo pour pointer vers la racine
    var logo = document.querySelector('.logo');
  if (logo) logo.setAttribute('href', '/index.html');

    // Vérifie la présence du menu dynamique
    if (!window.menuInjected) {
      var script = document.createElement('script');
      // Utilisation d'un chemin absolu et TrustedScriptURL si disponible
      var menuSrc = '/assets/js/menu.js';
      if (window.trustedTypes && window.trustedTypes.createPolicy) {
        var policy = window.trustedTypes.createPolicy('default', {
          createScriptURL: function (url) { return url; }
        });
        script.src = policy.createScriptURL(menuSrc);
      } else {
        script.src = menuSrc;
      }
      script.defer = true;
      document.body.appendChild(script);
      window.menuInjected = true;
    }
  });
})();
