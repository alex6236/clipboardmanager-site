'use strict';
// Держит язык страницы при переходах внутри сайта.
// Правило: RU-страницы ведут на RU, EN — на EN, страницы на других языках —
// на тот же язык, если такая страница есть (документация), иначе на EN.
// Переключатели языка (.lang, .toggle, ссылки с hreflang) не трогаем.
(function () {
  var lang = (document.documentElement.lang || 'ru').toLowerCase().split('-')[0];
  if (lang === 'ru') return; // русские страницы уже ведут на русские

  var DOCS = { de: 1, es: 1, fr: 1, it: 1, pl: 1, pt: 1 };

  function isAsset(path) {
    return /\/[^/]+\.[a-z0-9]{2,5}$/i.test(path) && !/\/index\.[a-z]{2}\.html$/i.test(path);
  }

  function isSkip(link) {
    if (link.hasAttribute('hreflang') || link.hasAttribute('download')) return true;
    if (link.closest('.lang, .toggle, .cm-lang')) return true;
    return false;
  }

  function docsFor(l) {
    if (l === 'ru') return '/docs/';
    if (l === 'en') return '/en/docs/';
    return DOCS[l] ? '/docs/index.' + l + '.html' : '/en/docs/';
  }

  function targetFor(path) {
    if (/^\/docs\/(index\.[a-z]{2}\.html)?$/.test(path)) {
      return docsFor(lang);
    }

    var orbit = /^\/clipboard-orbit(\/|$)/.test(path);
    var base = path;
    var isEn = false;

    if (orbit) {
      isEn = /^\/clipboard-orbit\/en(\/|$)/.test(path);
      base = path.replace(/^\/clipboard-orbit\/en(?=\/|$)/, '');
    } else {
      isEn = /^\/en(\/|$)/.test(path);
      base = path.replace(/^\/en(?=\/|$)/, '');
    }

    if (lang === 'en') {
      if (isEn) return path;
      return orbit ? '/clipboard-orbit/en' + base.replace(/^\/clipboard-orbit/, '') : '/en' + base;
    }

    // прочие языки есть только у документации, остальное — английские страницы
    if (orbit) {
      return isEn ? path : '/clipboard-orbit/en' + base.replace(/^\/clipboard-orbit/, '');
    }
    return isEn ? path : '/en' + base;
  }

  function fix(link) {
    if (isSkip(link)) return;
    var href = link.getAttribute('href');
    if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) return;

    var url;
    try { url = new URL(href, location.href); } catch (e) { return; }
    if (url.origin !== location.origin) return;
    if (isAsset(url.pathname)) return;

    var next = targetFor(url.pathname);
    // убираем устаревший ?lang=xx, если он совпадает с языком страницы
    if (url.searchParams && url.searchParams.get('lang') === lang) {
      url.searchParams.delete('lang');
      var qs = url.searchParams.toString();
      url.search = qs ? '?' + qs : '';
    }

    if (next && next !== url.pathname) {
      link.setAttribute('href', next + url.search + url.hash);
    } else if (url.search !== parseSearch(href) || url.hash !== parseHash(href)) {
      link.setAttribute('href', url.pathname + url.search + url.hash);
    }
  }

  function parseSearch(href) {
    try { return new URL(href, location.href).search; } catch (e) { return ''; }
  }

  function parseHash(href) {
    try { return new URL(href, location.href).hash; } catch (e) { return ''; }
  }

  function run() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) fix(links[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
