/* Shared password gate for the learning-games hub.
   Unlock once on index.html; p3.html and p5.html inherit the session.
   The same family password is used by all the games. */
(function () {
  var STORAGE_KEY = 'lg-hub-auth';
  var PWD_HASH = '4f27f717';

  function hash(text) {
    var h = 2166136261 >>> 0;
    var s = 'lg-hub|' + text;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }

  function isUnlocked() {
    try { return sessionStorage.getItem(STORAGE_KEY) === 'granted'; } catch (e) { return false; }
  }

  function rememberUnlock() {
    try { sessionStorage.setItem(STORAGE_KEY, 'granted'); } catch (e) {}
  }

  if (!isUnlocked()) document.documentElement.classList.add('locked');

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var screen = document.getElementById('lockScreen');
    var input = document.getElementById('pwdInput');
    var button = document.getElementById('pwdBtn');
    var error = document.getElementById('pwdErr');
    if (!screen || !input || !button || !error) return;

    function unlock() {
      if (hash(input.value.trim()) !== PWD_HASH) {
        error.hidden = false;
        input.value = '';
        input.focus();
        return;
      }
      rememberUnlock();
      error.hidden = true;
      document.documentElement.classList.remove('locked');
      var main = document.querySelector('main');
      if (main) {
        if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: true });
      }
    }

    button.addEventListener('click', unlock);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        unlock();
      }
    });
    input.addEventListener('input', function () { error.hidden = true; });

    if (document.documentElement.classList.contains('locked')) input.focus();
  });
})();
