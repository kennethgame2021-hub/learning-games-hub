/* Shared password gate for the learning-games hub.
   Unlock once on index.html; the child pages and subject games inherit the
   session. The unlock is also passed in the link URL (#lg=...) so it works in
   a new tab or when the browser blocks sessionStorage; the marker is removed
   from the address bar as soon as the next page reads it. */
(function () {
  var STORAGE_KEY = 'lg-hub-auth';
  var PWD_HASH = '4f27f717';
  var UNLOCK_HASH = 'lg=' + PWD_HASH;
  var unlocked = false;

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

  function clearHash() {
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  }

  unlocked = isUnlocked();
  if (!unlocked && location.hash === '#' + UNLOCK_HASH) {
    unlocked = true;
    rememberUnlock();
    clearHash();
  }
  if (!unlocked) document.documentElement.classList.add('locked');

  function tagLink(e) {
    if (!unlocked) return;
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var raw = link.getAttribute('href');
    if (!raw || /^(#|javascript:|mailto:|tel:)/i.test(raw)) return;
    var url;
    try { url = new URL(link.href, location.href); } catch (err) { return; }
    var sameOrigin = url.origin === location.origin;
    var isGame = url.hostname === 'kennethgame2021-hub.github.io';
    if (!sameOrigin && !isGame) return;
    url.hash = UNLOCK_HASH;
    link.href = url.href;
  }
  document.addEventListener('click', tagLink, true);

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
      unlocked = true;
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
