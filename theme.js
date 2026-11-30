'use strict';
// Тема сайта: сохранённый выбор применяется до отрисовки, иначе берётся системная.
// Подключается в <head> до стилей: <script src="/theme.js"></script>
(function () {
  var KEY = 'cm-theme';
  var root = document.documentElement;

  function readStored() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === 'dark' || v === 'light' ? v : null;
    } catch (e) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  }

  var stored = readStored();
  apply(stored || systemTheme());

  window.cmTheme = {
    get: function () {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    },
    set: function (theme) {
      var next = theme === 'dark' ? 'dark' : 'light';
      apply(next);
      try { window.localStorage.setItem(KEY, next); } catch (e) {}
      return next;
    },
    toggle: function () {
      return window.cmTheme.set(window.cmTheme.get() === 'dark' ? 'light' : 'dark');
    }
  };

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function () {
      if (!readStored()) apply(systemTheme());
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }
})();
