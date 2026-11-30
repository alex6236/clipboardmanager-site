'use strict';
// Ненавязчивое уведомление о файлах cookie и Яндекс.Метрике.
// Подключается на всех страницах сайта: <script src="/cookie-notice.js" defer></script>
// Язык берётся из <html lang>, ссылка на политику — из data-privacy (по умолчанию /privacy/ или /en/privacy/).
(function () {
  var STORAGE_KEY = 'cm-cookie-notice';

  try {
    if (window.localStorage.getItem(STORAGE_KEY) === '1') return;
  } catch (e) {
    // Приватный режим или запрет хранилища: показываем каждый раз.
  }

  var STRINGS = {
    ru: {
      text: 'Сайт использует файлы cookie и Яндекс.Метрику, чтобы понимать, какие страницы полезны.',
      link: 'Подробнее',
      btn: 'Понятно',
      label: 'Уведомление о файлах cookie'
    },
    en: {
      text: 'This site uses cookies and Yandex Metrica to see which pages are useful.',
      link: 'Learn more',
      btn: 'Got it',
      label: 'Cookie notice'
    },
    de: {
      text: 'Diese Website verwendet Cookies und Yandex Metrica, um zu sehen, welche Seiten nützlich sind.',
      link: 'Mehr erfahren',
      btn: 'Verstanden',
      label: 'Hinweis zu Cookies'
    },
    es: {
      text: 'Este sitio usa cookies y Yandex Metrica para saber qué páginas son útiles.',
      link: 'Más información',
      btn: 'Entendido',
      label: 'Aviso sobre cookies'
    },
    fr: {
      text: 'Ce site utilise des cookies et Yandex Metrica pour savoir quelles pages sont utiles.',
      link: 'En savoir plus',
      btn: 'Compris',
      label: 'Avis relatif aux cookies'
    },
    it: {
      text: 'Questo sito usa cookie e Yandex Metrica per capire quali pagine sono utili.',
      link: 'Scopri di più',
      btn: 'Ho capito',
      label: 'Avviso sui cookie'
    },
    pl: {
      text: 'Ta strona używa plików cookie i Yandex Metrica, aby wiedzieć, które strony są przydatne.',
      link: 'Dowiedz się więcej',
      btn: 'Rozumiem',
      label: 'Informacja o plikach cookie'
    },
    pt: {
      text: 'Este site usa cookies e o Yandex Metrica para saber quais páginas são úteis.',
      link: 'Saiba mais',
      btn: 'Entendi',
      label: 'Aviso sobre cookies'
    }
  };

  var lang = (document.documentElement.lang || 'ru').toLowerCase().split('-')[0];
  var s = STRINGS[lang] || STRINGS.en;
  s.close = s.close || 'Close notification';

  // Ссылка на политику зависит от раздела сайта, а не от разметки страницы:
  // так она остаётся верной и после пересборки страниц генераторами.
  var privacy = privacyUrl(location.pathname);

  function privacyUrl(p) {
    var isEn = /(^|\/)en(\/|$)/.test(p);
    if (/(^|\/)clipboard-orbit(\/|$)/.test(p)) {
      return isEn ? '/clipboard-orbit/en/privacy/' : '/clipboard-orbit/privacy/';
    }
    return isEn ? '/en/privacy/' : '/privacy/';
  }

  var CSS = [
    '.cm-cookie{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:14px;',
    'max-width:min(470px,calc(100vw - 32px));padding:14px 16px;border-radius:8px;',
    'background:var(--panel,#ffffff);color:var(--text,#1f2430);border:1px solid var(--border,#e1e6ec);',
    'box-shadow:0 10px 30px rgba(0,0,0,.16);',
    "font-family:'Segoe UI Variable Text','Segoe UI',system-ui,-apple-system,sans-serif;",
    'font-size:13.5px;line-height:1.5;text-align:left;animation:cm-cookie-in .22s ease-out}',
    '.cm-cookie p{margin:0;flex:1 1 auto}',
    '.cm-cookie a{color:var(--accent,#0078d4);text-decoration:underline;text-underline-offset:2px;white-space:nowrap}',
    '.cm-cookie a:hover{color:var(--accent-hover,#106ebe)}',
    '.cm-cookie .cm-cookie-actions{display:flex;align-items:center;gap:10px;flex:0 0 auto}',
    '.cm-cookie .cm-cookie-close{font:inherit;font-size:15px;line-height:1;cursor:pointer;border:0;border-radius:4px;',
    'padding:8px 9px;color:var(--muted,#5d6a78);background:transparent}',
    '.cm-cookie .cm-cookie-close:hover{background:var(--panel2,#f3f5f7);color:var(--text,#1f2430)}',
    '.cm-cookie button{flex:0 0 auto;font:inherit;font-weight:600;cursor:pointer;border:0;border-radius:4px;',
    'padding:8px 14px;color:#ffffff;background:var(--accent,#0078d4);white-space:nowrap}',
    '.cm-cookie button:hover{background:var(--accent-hover,#106ebe)}',
    '.cm-cookie button:focus-visible,.cm-cookie a:focus-visible{outline:2px solid var(--accent,#0078d4);outline-offset:2px}',
    '@media (max-width:560px){.cm-cookie{left:8px;right:8px;bottom:8px;max-width:none;flex-direction:column;',
    'align-items:stretch;gap:10px}.cm-cookie .cm-cookie-actions{gap:8px}',
    '.cm-cookie .cm-cookie-actions > button:first-child{flex:1 1 auto;width:auto;padding:10px 14px}',
    '.cm-cookie .cm-cookie-close{width:auto;flex:0 0 auto}}',
    '@media (prefers-reduced-motion:reduce){.cm-cookie{animation:none}}',
    '@keyframes cm-cookie-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'
  ].join('');

  function mount() {
    if (document.getElementById('cm-cookie')) return;

    var style = document.createElement('style');
    style.id = 'cm-cookie-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.id = 'cm-cookie';
    box.className = 'cm-cookie';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', s.label);

    var text = document.createElement('p');
    text.appendChild(document.createTextNode(s.text + ' '));

    var link = document.createElement('a');
    link.href = privacy;
    link.textContent = s.link;
    text.appendChild(link);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = s.btn;

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'cm-cookie-close';
    close.setAttribute('aria-label', s.close);
    close.textContent = '\u00d7';

    var actions = document.createElement('div');
    actions.className = 'cm-cookie-actions';
    actions.appendChild(btn);
    actions.appendChild(close);

    function dismiss() {
      try { window.localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
      document.removeEventListener('keydown', onKey);
      if (box.parentNode) box.parentNode.removeChild(box);
    }

    function onKey(ev) {
      if (ev.key === 'Escape') dismiss();
    }

    btn.addEventListener('click', dismiss);
    close.addEventListener('click', dismiss);
    document.addEventListener('keydown', onKey);

    box.appendChild(text);
    box.appendChild(actions);
    document.body.appendChild(box);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
