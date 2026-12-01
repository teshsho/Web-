// TOP26 — номинации 2026 года: переменные, функции, setTimeout и работа с DOM.

const hint = document.getElementById('hint');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const yandexLinks = document.querySelectorAll('a[href*="music.yandex.ru"]');

// Все ссылки на Яндекс Музыку открываются в новой вкладке
function prepareExternalLinks() {
  yandexLinks.forEach(function (link) {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
}
prepareExternalLinks();

// Декоративная волна из 32 полосок
function buildWave() {
  const wave = document.getElementById('wave');
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 32; i += 1) {
    const bar = document.createElement('span');
    bar.style.setProperty('--h', 20 + Math.random() * 70 + '%');
    bar.style.animationDelay = (i % 8) * -0.14 + 's';
    fragment.appendChild(bar);
  }
  wave.appendChild(fragment);
}
buildWave();

// Подсветка активного пункта меню при прокрутке
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(function (section) { observer.observe(section); });
}

// Подсказка о победителях появляется через 1,2 секунды
function showHint(message) {
  hint.textContent = message;
  window.setTimeout(function () { hint.classList.add('is-visible'); }, 1200);
  window.setTimeout(function () { hint.classList.remove('is-visible'); }, 6000);
}
showHint('Прорыв года — VILLIAN, трек года — «Династия» 🎧');

document.getElementById('year').textContent = new Date().getFullYear();
