/* 소B네 컴퍼니 · SoBine Co. — 공통 동작 (테마 전환, 읽기 진행 표시, 복사 버튼) */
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

  // ---------- 공통: 클립보드 복사 (프롬프트 박스 · 이 페이지 링크) ----------
  function copyToClipboard(text, onDone) {
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); onDone(); } catch (e) {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone, fallback);
    } else {
      fallback();
    }
  }

  function flashButton(button, copiedText, originalText) {
    button.textContent = copiedText;
    button.setAttribute('data-copied', 'true');
    window.setTimeout(function () {
      button.textContent = originalText;
      button.removeAttribute('data-copied');
    }, 1800);
  }

  // 프롬프트 박스: .prompt-copy[data-copy-target] 원클릭 복사
  var promptButtons = document.querySelectorAll('.prompt-copy');
  Array.prototype.forEach.call(promptButtons, function (pBtn) {
    if (pBtn.getAttribute('data-copy-wired') === '1') return;
    pBtn.setAttribute('data-copy-wired', '1');
    var pLabel = pBtn.textContent;
    pBtn.addEventListener('click', function () {
      var target = document.getElementById(pBtn.getAttribute('data-copy-target'));
      if (!target) return;
      copyToClipboard(target.textContent, function () { flashButton(pBtn, '복사됨 ✓', pLabel); });
    });
  });

  // 이 페이지 링크 복사: .link-copy 버튼이 없으면 글 머리(.article-header / .page-header)에 넣는다
  function pageUrl() {
    var link = document.querySelector('link[rel="canonical"]');
    return (link && link.href) ? link.href : window.location.href;
  }

  var linkButtons = document.querySelectorAll('.link-copy');
  if (!linkButtons.length) {
    var host = document.querySelector('.article-header') || document.querySelector('.page-header');
    if (host) {
      var wrap = document.createElement('div');
      wrap.className = 'share-actions';
      var lBtn = document.createElement('button');
      lBtn.type = 'button';
      lBtn.className = 'link-copy';
      lBtn.textContent = 'AI에게 넘길 링크 복사';
      lBtn.setAttribute('aria-label', '지금 보고 있는 페이지 주소를 복사해 AI에게 넘길 수 있게 합니다');
      var byline = host.querySelector('.article-byline');
      if (byline && byline.parentNode === host) host.insertBefore(wrap, byline.nextSibling);
      else host.appendChild(wrap);
      wrap.appendChild(lBtn);
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.link-copy'), function (lBtn) {
    if (lBtn.getAttribute('data-copy-wired') === '1') return;
    lBtn.setAttribute('data-copy-wired', '1');
    var lLabel = lBtn.getAttribute('data-label') || lBtn.textContent;
    lBtn.addEventListener('click', function () {
      copyToClipboard(pageUrl(), function () { flashButton(lBtn, '링크 복사됨 ✓', lLabel); });
    });
  });
})();
