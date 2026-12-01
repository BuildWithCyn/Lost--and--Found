(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    const screen = document.getElementById('welcome-screen');
    const enter = document.getElementById('welcome-enter');
    if (!screen || !enter) return;
    document.body.classList.add('welcome-open');
    Array.from(document.body.children).forEach(function (child) {
      if (child !== screen) child.inert = true;
    });
    enter.focus({ preventScroll: true });
    screen.addEventListener('keydown', function (event) {
      if (event.key === 'Tab') {
        event.preventDefault();
        enter.focus();
      }
    });
    enter.addEventListener('click', function () {
      screen.classList.add('welcome-screen-leaving');
      document.body.classList.remove('welcome-open');
      Array.from(document.body.children).forEach(function (child) { child.inert = false; });
      window.setTimeout(function () {
        screen.hidden = true;
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }, 420);
    }, { once: true });
  });
})();
