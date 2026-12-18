/* 소B네 컴퍼니 · SoBine Co. — 공통 동작 (테마 전환, 읽기 진행 표시) */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function updateButton() {
    if (!btn) return;
    var dark = currentTheme() === 'dark';
    btn.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    var icon = btn.querySelector('.theme-icon');
    var label = btn.querySelector('.theme-label');
    if (icon) icon.textContent = dark ? '☀' : '☾';
    if (label) label.textContent = dark ? '라이트' : '다크';
  }

  if (btn) {
    updateButton();
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('sobineco-theme', next); } catch (e) {}
      updateButton();
    });
  }

  // 시스템 테마가 바뀌면(사용자가 직접 고른 적이 없을 때만) 따라간다.
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem('sobineco-theme'); } catch (err) {}
      if (!saved) {
        root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        updateButton();
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  // 푸터 연도 자동 갱신
  var yearEls = document.querySelectorAll('[data-current-year]');
  for (var i = 0; i < yearEls.length; i++) {
    yearEls[i].textContent = String(new Date().getFullYear());
  }
})();
