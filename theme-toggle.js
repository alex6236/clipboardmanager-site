'use strict';
// Кнопка переключения темы: добавляется в шапку любой страницы.
// Требует /theme.js (он применяет выбранную тему). Подключать с defer.
(function () {
  var LABELS = {
    ru: { switch: 'Сменить тему', toDark: 'Тёмная тема', toLight: 'Светлая тема' },
    en: { switch: 'Switch theme', toDark: 'Dark theme', toLight: 'Light theme' },
    de: { switch: 'Design wechseln', toDark: 'Dunkles Design', toLight: 'Helles Design' },
    es: { switch: 'Cambiar tema', toDark: 'Tema oscuro', toLight: 'Tema claro' },
    fr: { switch: 'Changer de thème', toDark: 'Thème sombre', toLight: 'Thème clair' },
    it: { switch: 'Cambia tema', toDark: 'Tema scuro', toLight: 'Tema chiaro' },
    pl: { switch: 'Zmień motyw', toDark: 'Motyw ciemny', toLight: 'Motyw jasny' },
    pt: { switch: 'Mudar tema', toDark: 'Tema escuro', toLight: 'Tema claro' }
  };

  var lang = (document.documentElement.lang || 'ru').toLowerCase().split('-')[0];
  var L = LABELS[lang] || LABELS.en;

  var CSS = [
    '.cm-theme-btn{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;',
    'width:32px;height:32px;margin:0 0 0 6px;padding:0;border:1px solid transparent;border-radius:8px;',
    'background:transparent;color:var(--muted,#5d6a78);cursor:pointer;vertical-align:middle;',
    "font:inherit;transition:background .12s ease,color .12s ease}",
    '.cm-theme-btn:hover{background:var(--panel2,rgba(127,127,127,.14));color:var(--text,#1f2430)}',
    '.cm-theme-btn:focus-visible{outline:2px solid var(--accent,#0078d4);outline-offset:2px}',
    '.cm-theme-btn svg{display:block;width:17px;height:17px}',
    'html[data-theme="dark"] .cm-theme-btn .cm-icon-sun{display:none}',
    'html:not([data-theme="dark"]) .cm-theme-btn .cm-icon-moon{display:none}',
    // на узких экранах шапка переносится, иначе кнопка выталкивает ссылки за край
    '@media (max-width:640px){',
    'header .container,header .nav,header .nav-inner,header .wrap{flex-wrap:wrap;gap:10px}',
    'header .nav-links{flex-wrap:wrap;gap:8px 14px}',
    'header nav{flex-wrap:wrap;row-gap:8px}',
    '}'
  ].join('');

  var SUN = '<svg class="cm-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>';
  var MOON = '<svg class="cm-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';

  function sync(btn) {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', L.switch);
    btn.setAttribute('title', dark ? L.toLight : L.toDark);
  }

  function bind(btn) {
    if (btn.dataset.cmThemeBound === '1') return;
    btn.dataset.cmThemeBound = '1';
    sync(btn);
    btn.addEventListener('click', function () {
      if (window.cmTheme) window.cmTheme.toggle();
      else {
        var root = document.documentElement;
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('cm-theme', next); } catch (e) {}
      }
      sync(btn);
    });
    new MutationObserver(function () { sync(btn); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function mount() {
    var existing = document.getElementById('themeToggle');
    if (existing) { bind(existing); return; }

    var header = document.querySelector('header');
    if (!header) return;
    if (header.querySelector('.cm-theme-btn')) return;

    var host = header.querySelector('.nav-links') ||
      header.querySelector('nav') ||
      header.querySelector('.wrap') ||
      header;

    var style = document.createElement('style');
    style.id = 'cm-theme-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cm-theme-btn';
    btn.innerHTML = SUN + MOON;

    host.appendChild(btn);
    bind(btn);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
