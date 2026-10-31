(function () {
  var root = document.documentElement;
  var CV = { es: 'cv/CV_Anderson_Restrepo_ES.pdf', en: 'cv/CV_Anderson_Restrepo_EN.pdf' };

  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ----- Idioma -----
  function ponerIdioma(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.querySelectorAll('[data-cv]').forEach(function (a) { a.setAttribute('href', CV[lang]); });
    document.title = lang === 'en'
      ? 'Anderson Restrepo · Application Support Engineer'
      : 'Anderson Restrepo · Application Support Engineer';
  }
  var url = new URLSearchParams(location.search).get('lang');
  var inicial = (url === 'en' || url === 'es') ? url
    : (leer('lang') || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'));
  ponerIdioma(inicial);
  document.getElementById('btn-lang').addEventListener('click', function () {
    var nuevo = root.getAttribute('data-lang') === 'es' ? 'en' : 'es';
    ponerIdioma(nuevo); guardar('lang', nuevo);
  });

  // ----- Tema -----
  var tema = leer('theme');
  if (tema) root.setAttribute('data-theme', tema);
  document.getElementById('btn-theme').addEventListener('click', function () {
    var oscuro = root.getAttribute('data-theme')
      ? root.getAttribute('data-theme') === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var nuevo = oscuro ? 'light' : 'dark';
    root.setAttribute('data-theme', nuevo); guardar('theme', nuevo);
  });
})();
