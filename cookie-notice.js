'use strict';
// Уведомление о cookie и согласие на Яндекс.Метрику.
// Подключается на всех страницах: <script src="/cookie-notice.js" defer></script>
// Метрика загружается только после явного согласия. Язык берётся из <html lang>.
(function () {
  var STORAGE_KEY = 'cm-consent-v2';
  var METRIKA_ID = 114086821;
  var metrikaLoaded = false;

  var STRINGS = {
    ru: {
      text: 'Сайт использует файлы cookie. Необходимые — для работы страниц, аналитические (Яндекс.Метрика) — только с вашего согласия.',
      link: 'Подробнее',
      accept: 'Принять все',
      decline: 'Только необходимые',
      label: 'Согласие на использование cookie',
      close: 'Закрыть и оставить только необходимые'
    },
    en: {
      text: 'This site uses cookies. Essential ones keep the pages working; analytics (Yandex Metrica) only with your consent.',
      link: 'Learn more',
      accept: 'Accept all',
      decline: 'Essential only',
      label: 'Cookie consent',
      close: 'Close and keep essential only'
    },
    de: {
      text: 'Diese Website verwendet Cookies. Notwendige sorgen für die Funktion der Seiten, Analyse-Cookies (Yandex Metrica) nur mit Ihrer Zustimmung.',
      link: 'Mehr erfahren',
      accept: 'Alle akzeptieren',
      decline: 'Nur notwendige',
      label: 'Cookie-Zustimmung',
      close: 'Schließen, nur notwendige behalten'
    },
    es: {
      text: 'Este sitio usa cookies. Las necesarias hacen funcionar las páginas; las analíticas (Yandex Metrica) solo con su consentimiento.',
      link: 'Más información',
      accept: 'Aceptar todo',
      decline: 'Solo necesarias',
      label: 'Consentimiento de cookies',
      close: 'Cerrar y dejar solo las necesarias'
    },
    fr: {
      text: 'Ce site utilise des cookies. Les cookies nécessaires font fonctionner les pages ; les cookies d’analyse (Yandex Metrica) uniquement avec votre consentement.',
      link: 'En savoir plus',
      accept: 'Tout accepter',
      decline: 'Nécessaires seulement',
      label: 'Consentement aux cookies',
      close: 'Fermer et garder les nécessaires'
    },
    it: {
      text: 'Questo sito usa cookie. Quelli necessari fanno funzionare le pagine; quelli analitici (Yandex Metrica) solo con il tuo consenso.',
      link: 'Scopri di più',
      accept: 'Accetta tutto',
      decline: 'Solo necessari',
      label: 'Consenso ai cookie',
      close: 'Chiudi e mantieni solo i necessari'
    },
    pl: {
      text: 'Ta strona używa plików cookie. Niezbędne zapewniają działanie stron, analityczne (Yandex Metrica) tylko za Twoją zgodą.',
      link: 'Dowiedz się więcej',
      accept: 'Akceptuj wszystkie',
      decline: 'Tylko niezbędne',
      label: 'Zgoda na pliki cookie',
      close: 'Zamknij, zostaw tylko niezbędne'
    },
    pt: {
      text: 'Este site usa cookies. Os necessários mantêm as páginas funcionando; os analíticos (Yandex Metrica) apenas com o seu consentimento.',
      link: 'Saiba mais',
      accept: 'Aceitar tudo',
      decline: 'Apenas necessários',
      label: 'Consentimento de cookies',
      close: 'Fechar e manter apenas os necessários'
    }
  };

  function readConsent() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var v = JSON.parse(raw);
      if (v && typeof v === 'object') return v;
      return null;
    } catch (e) { return null; }
  }

  function saveConsent(analytics) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        analytics: !!analytics, ts: Date.now(), v: 2
      }));
    } catch (e) {}
  }

  function loadMetrika() {
    if (metrikaLoaded) return;
    metrikaLoaded = true;
    var s = document.createElement('script');
    s.async = 1;
    s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + METRIKA_ID;
    s.onload = function () {
      try {
        window.ym(METRIKA_ID, 'init', {
          ssr: true,
          webvisor: true,
          clickmap: true,
          referrer: document.referrer,
          url: location.href,
          accurateTrackBounce: true,
          trackLinks: true
        });
      } catch (e) {}
    };
    document.head.appendChild(s);
  }

  if (!window.ym) {
    window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = 1 * new Date();
  }

  var stored = readConsent();
  if (stored && stored.analytics) loadMetrika();

  var lang = (document.documentElement.lang || 'ru').toLowerCase().split('-')[0];
  var s = STRINGS[lang] || STRINGS.en;
  s.close = s.close || 'Close';

  function privacyUrl(p) {
    var isEn = /(^|\/)en(\/|$)/.test(p);
    if (/(^|\/)clipboard-orbit(\/|$)/.test(p)) {
      return isEn ? '/clipboard-orbit/en/privacy/' : '/clipboard-orbit/privacy/';
    }
    return isEn ? '/en/privacy/' : '/privacy/';
  }

  var privacy = privacyUrl(location.pathname);

  var CSS = [
    '.cm-cookie{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:14px;',
    'max-width:min(560px,calc(100vw - 32px));padding:14px 16px;border-radius:8px;',
    'background:var(--panel,#ffffff);color:var(--text,#1f2430);border:1px solid var(--border,#e1e6ec);',
    'box-shadow:0 10px 30px rgba(0,0,0,.16);',
    "font-family:'Segoe UI Variable Text','Segoe UI',system-ui,-apple-system,sans-serif;",
    'font-size:13.5px;line-height:1.5;text-align:left;animation:cm-cookie-in .22s ease-out}',
    '.cm-cookie p{margin:0;flex:1 1 auto}',
    '.cm-cookie a{color:var(--accent,#0078d4);text-decoration:underline;text-underline-offset:2px;white-space:nowrap}',
    '.cm-cookie a:hover{color:var(--accent-hover,#106ebe)}',
    '.cm-cookie .cm-cookie-actions{display:flex;align-items:center;gap:8px;flex:0 0 auto;flex-wrap:wrap}',
    '.cm-cookie button{flex:0 0 auto;font:inherit;font-weight:600;cursor:pointer;border:0;border-radius:4px;',
    'padding:8px 14px;white-space:nowrap}',
    '.cm-cookie .cm-cookie-decline{color:var(--accent,#0078d4);background:var(--panel2,#f3f5f7)}',
    '.cm-cookie .cm-cookie-decline:hover{background:var(--border,#e1e6ec)}',
    '.cm-cookie .cm-cookie-accept{color:#ffffff;background:var(--accent,#0078d4)}',
    '.cm-cookie .cm-cookie-accept:hover{background:var(--accent-hover,#106ebe)}',
    '.cm-cookie .cm-cookie-close{font:inherit;font-size:15px;line-height:1;cursor:pointer;border:0;border-radius:4px;',
    'padding:8px 9px;color:var(--muted,#5d6a78);background:transparent}',
    '.cm-cookie .cm-cookie-close:hover{background:var(--panel2,#f3f5f7);color:var(--text,#1f2430)}',
    '.cm-cookie button:focus-visible,.cm-cookie a:focus-visible{outline:2px solid var(--accent,#0078d4);outline-offset:2px}',
    '@media (max-width:560px){.cm-cookie{left:8px;right:8px;bottom:8px;max-width:none;flex-direction:column;',
    'align-items:stretch;gap:10px}.cm-cookie .cm-cookie-actions{gap:6px}',
    '.cm-cookie .cm-cookie-actions > button{flex:1 1 calc(50% - 6px);padding:10px 10px;white-space:normal}',
    '.cm-cookie .cm-cookie-close{flex:0 0 auto;width:auto}}',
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

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.className = 'cm-cookie-accept';
    accept.textContent = s.accept;

    var decline = document.createElement('button');
    decline.type = 'button';
    decline.className = 'cm-cookie-decline';
    decline.textContent = s.decline;

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'cm-cookie-close';
    close.setAttribute('aria-label', s.close);
    close.textContent = '\u00d7';

    var actions = document.createElement('div');
    actions.className = 'cm-cookie-actions';
    actions.appendChild(accept);
    actions.appendChild(decline);
    actions.appendChild(close);

    function dismiss(analytics) {
      saveConsent(analytics);
      if (analytics) loadMetrika();
      document.removeEventListener('keydown', onKey);
      if (box.parentNode) box.parentNode.removeChild(box);
    }

    function onKey(ev) {
      if (ev.key === 'Escape') dismiss(false);
    }

    accept.addEventListener('click', function () { dismiss(true); });
    decline.addEventListener('click', function () { dismiss(false); });
    close.addEventListener('click', function () { dismiss(false); });
    document.addEventListener('keydown', onKey);

    box.appendChild(text);
    box.appendChild(actions);
    document.body.appendChild(box);
  }

  if (!stored) {
    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount);
  }

  window.cmConsentOpen = function () {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    mount();
  };
})();
