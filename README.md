# sobineco-hub — 소B네 컴퍼니(SoBine Co.) 메인 허브

개인 도메인 **sobine.co.kr** 에 연결된 정적 웹사이트입니다. GitHub Pages로 배포됩니다.

- 배포 주소: https://sobine.co.kr/
- 저장소: https://github.com/leejh3233-star/sobineco-hub
- 도메인 등록: 호스팅케이알(hosting.kr), 2026-12-19 ~ 2027-12-19 (네임서버 ns1~4.hosting.co.kr)
- DNS: `A @` → GitHub Pages IP 4개, `CNAME www` → `leejh3233-star.github.io`
- 저장소 루트 `CNAME` 파일: `sobine.co.kr`

## 구조

```
index.html                홈
about/index.html          소개 (운영자 이준형 · #author)
apps/index.html           앱·도구 허브 (소B 게임즈 · 소B 스터디 · 무료 도구함)
apps/cloudbowl/           구름어항 2.0.4 · 별고래의 노래 (소B 게임즈)
apps/brickpop/            브릭팝 (소B 게임즈, 출시 준비 중)
apps/dotori-tidy/         도토리 정리단 · 별기차 소풍 (소B 게임즈, 출시 준비 중)
apps/sonsapass-2027/      손해사정사 2027 학습실 (소B 스터디)
apps/study-note/          손해사정사 공부노트 2.7.0 (소B 스터디)
guides/index.html         가이드 목록
guides/<slug>/index.html  가이드 6편 (실명 바이라인 · Person JSON-LD)
contact/index.html        문의
privacy/index.html        개인정보처리방침 (AdSense·쿠키·GA4 안내 포함)
editorial/index.html      편집 원칙 (검증·AI 활용·정정·광고 원칙)
terms/index.html          이용약관
404.html                  없는 페이지 안내 (noindex)
assets/                   style.css · site.js · favicon.svg
assets/guide/<slug>/      가이드별 실제 캡처 이미지(WebP, 01.webp…) — AI 생성 도해 금지
ads.txt                   Google AdSense 게시자 ID (pub-4187676854216792)
robots.txt                크롤링 허용 + sitemap 위치
sitemap.xml               전체 페이지 목록
tools/switch_domain.py    도메인 전환 시 주소 일괄 치환 (최초 1회 사용)
.nojekyll                 Jekyll 처리 생략
```

모든 내부 링크는 상대 경로입니다(404.html은 루트 절대 경로).

## 도메인 · HTTPS

- DNS 레코드와 GitHub Pages Custom domain(`sobine.co.kr`)이 연결되어 있습니다.
- `CNAME` 파일을 지우거나 바꾸면 Pages 도메인이 함께 바뀌므로 주의합니다.
- HTTPS 인증서는 GitHub Pages가 발급하며, DNS 전파 후 Enforce HTTPS를 켭니다.

## 애드센스 연동

- `ads.txt`: `google.com, pub-4187676854216792, DIRECT, f08c47fec0942fa0` 게시 중.
- AdSense 사이트 추가 후, 모든 HTML의 `<head>` 안에 있는 `<!-- Google AdSense: 승인 후 이 위치에 ... -->` 주석 아래에 AdSense가 준 스크립트를 붙여 넣습니다.
  예: `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4187676854216792" crossorigin="anonymous"></script>`
- 광고 단위는 AdSense 승인 후 가이드 본문에만 배치합니다(홈·앱·문의·개인정보·편집 원칙·이용약관 페이지에는 광고 단위 없음).

## Google Analytics 4 연동

- 2026-12-19 Google Analytics 4 계정 `소B네 컴퍼니` / 속성 `sobine.co.kr` 생성, 웹 데이터 스트림 `소B네 컴퍼니 웹`(`https://sobine.co.kr`, 스트림 ID `16583971039`) 연결.
- 측정 ID: `G-G6K3BQ46N5` — 모든 HTML(16개) `<head>` 안의 `<!-- Google tag (gtag.js) -->` 스니펫에 적용. 각 페이지에 한 번만 넣습니다.
- GA4 관리 → 제품 링크 → Search Console 링크: `sobine.co.kr`(도메인 속성) ↔ `소B네 컴퍼니 웹` 연결됨.
- 수집·차단 안내는 `privacy/index.html` 제8항에 반영.

## 콘텐츠 수정

가이드 본문은 `guides/<slug>/index.html` 을 직접 고치면 됩니다. 새 글은 기존 글 폴더를 복사해 slug 폴더를 만들고, `guides/index.html`·`index.html`·`sitemap.xml` 에 링크를 추가합니다. 글을 고치면 상단의 수정일과 JSON-LD `dateModified`, sitemap `lastmod` 를 함께 맞춥니다.

작성자·검증·정정·광고 원칙은 `editorial/index.html`, 사이트 이용 조건은 `terms/index.html` 에 있습니다.

## 주의

- 공개 저장소입니다. 비밀번호·API 키·개인정보를 넣지 마세요.
- 연락처 이메일: leejh3233@gmail.com
