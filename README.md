# sobineco-hub — 소B네 컴퍼니(SoBine Co.) 메인 허브

개인 도메인 **sobineco.com** 에 연결할 정적 웹사이트입니다. GitHub Pages로 배포됩니다.

- 현재 배포 주소: https://leejh3233-star.github.io/sobineco-hub/
- 목표 도메인: https://sobineco.com/ (도메인 등록·DNS 연결 후 `tools/switch_domain.py` 실행)

## 구조

```
index.html              홈
about/index.html        소개
apps/index.html         운영 앱·도구 쇼케이스
guides/index.html       가이드 목록
guides/<slug>/index.html  가이드 6편
contact/index.html      문의
privacy/index.html      개인정보처리방침 (AdSense·쿠키 안내 포함)
404.html                없는 페이지 안내
assets/                 style.css · site.js · favicon.svg
ads.txt                 AdSense 게시자 ID 자리표시자(주석 상태)
robots.txt              크롤링 허용 + sitemap 위치
sitemap.xml             전체 페이지 목록
tools/switch_domain.py  도메인 전환 시 주소 일괄 치환
.nojekyll               Jekyll 처리 생략
```

모든 내부 링크는 상대 경로입니다. GitHub Pages 하위 주소(`/sobineco-hub/`)에서도, 커스텀 도메인 루트에서도 그대로 동작합니다.

## 도메인 연결 절차 (sobineco.com)

1. 도메인 등록 업체(또는 Cloudflare)에서 `sobineco.com` DNS 설정:
   - `A` 레코드 `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` 레코드 `www` → `leejh3233-star.github.io`
   - 서브도메인 `study` / `aquarium` / `tools` 는 각 앱의 배포처로 연결 (예: Vercel CNAME)
2. 저장소 **Settings → Pages → Custom domain** 에 `sobineco.com` 입력 → 저장
3. 저장소 루트에서 실행: `python3 tools/switch_domain.py https://sobineco.com`
   (HTML·sitemap·robots 안의 github.io 주소를 sobineco.com 으로 바꾸고 `CNAME` 파일 생성)
4. 변경분을 commit·push → Pages 빌드 완료 후 `https://sobineco.com/` 확인
5. 같은 화면에서 **Enforce HTTPS** 체크

> `CNAME` 파일을 먼저 만들면 github.io 주소가 도메인으로 리다이렉트됩니다. DNS 준비가 끝난 뒤에 실행하세요.

## 애드센스 연동 (승인 후)

1. AdSense 콘솔에서 사이트 `sobineco.com` 추가 → 소유권 확인용 스니펫을 받습니다.
2. 모든 HTML의 `<head>` 안에 있는 `<!-- Google AdSense: 승인 후 이 위치에 ... -->` 주석 아래에 받은 스크립트를 붙여 넣습니다.
   예: `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0000000000000000" crossorigin="anonymous"></script>`
3. `ads.txt` 의 주석을 풀고 `pub-0000000000000000` 을 실제 게시자 ID로 바꿉니다.
4. 광고를 넣을 위치에는 AdSense에서 받은 광고 단위 코드를 본문 상단/하단 등에 붙입니다.

## 콘텐츠 수정

가이드 본문은 `guides/<slug>/index.html` 을 직접 고치면 됩니다. 새 글은 기존 글 폴더를 복사해 slug 폴더를 만들고, `guides/index.html`·`index.html`·`sitemap.xml` 에 링크를 추가하세요.

## 주의

- 공개 저장소입니다. 비밀번호·API 키·개인정보를 넣지 마세요.
- 연락처 이메일: leejh3233@gmail.com
