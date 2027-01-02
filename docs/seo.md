# SEO 정리 — 지금 되어 있는 것 / 남은 것

작성 2026-10-29 · 대상: 큐브베리 랜딩(`Landing_Cuberry`) · 정본 주소 **https://www.cuberry.kr/**
관련 문서: `docs/domain-setup.md`(도메인·DNS), `README.md`(랜딩·CMS·i18n)

---

## 0. TL;DR

| 구분 | 상태 |
| --- | --- |
| 색인 정본(도메인·canonical·hreflang·OG) | ✅ 완료 (2026-10-24) |
| `robots.txt` · `sitemap.xml` | ✅ 완료 · **2026-10-29 이미지 sitemap·소스 경로 차단 추가** |
| 구조화 데이터(JSON-LD) | ✅ 회사(Organization) → **2026-10-29 사이트·상품·FAQ·사업장 추가** |
| 색인 정책 메타(robots·max-image-preview) | ✅ 2026-10-29 추가 |
| 스크립트를 안 돌리는 로봇이 읽는 글 | ✅ 2027-01 부터 빌드가 화면을 그대로 그려 넣음(손으로 적던 정적 셸은 삭제) |
| 검색엔진 등록·사이트맵 제출 | ⬜ **남음 — 사람이 직접 해야 함**(3장) |
| 네이버·다음 수집 요청 | ⬜ 남음(3장) |
| 글마다의 주소 · 영문 정적 페이지 | ✅ 2027-01 추가 — `docs/pages-guide.md` |
| `VideoObject` | ⬜ 선택 과제(4장) |

검증은 `npm run test:seo` 한 번으로 끝납니다(아래 5장).

---

## 1. 지금 색인이 되는 구조

```
https://www.cuberry.kr/                 ← 국문 첫 화면
https://www.cuberry.kr/works/{이름}/     ← 작품마다 한 쪽
https://www.cuberry.kr/news/{이름}/      ← 공지마다 한 쪽
https://www.cuberry.kr/press/{이름}/     ← 언론 보도마다 한 쪽
https://www.cuberry.kr/company/ · /faq/
https://www.cuberry.kr/en/…             ← 위 모든 쪽의 영문판
        /kr/                            ← 진입용 별칭(noindex) → `/` 로 보냄
```

- 첫 화면을 뺀 쪽은 스크립트 없이 열리는 HTML 입니다. 모두 `scripts/build-pages.mjs` 가 `landing/pages/*.json` 으로 만듭니다.
- 랜딩은 **단일 HTML(React 단일 파일)** 이고, 콘텐츠 탭은 패널을 `hidden` 으로 감출 뿐 DOM 에서 지우지 않습니다.
  → 탭을 켜지 않아도 회사소개·스튜디오·XCONDA·문의의 모든 문구가 크롤러에게 그대로 읽힙니다.
- 첫 화면도 빌드할 때 React 화면을 그대로 그려 넣으므로, 스크립트를 실행하지 않는 로봇이 읽는 글과 화면의 글이 늘 같습니다.
- GitHub Pages 가 저장소를 루트로 배포하므로 `/landing/`·`/docs/`·`/test/` 같은 **소스 경로도 같은 도메인에서 열립니다.**
  canonical 이 `/` 라 중복 색인은 막히지만, 검색 결과에 섞이지 않도록 `robots.txt` 에서 한 번 더 막았습니다.

---

## 2. 이번에 추가한 것 (2026-10-29)

| 항목 | 위치 | 내용 |
| --- | --- | --- |
| 구조화 데이터 `@graph` | `landing/src/seo/structured-data.ts` + `landing/vite.config.ts` | `WebSite` · `ItemList`(사업장) · `OfferCatalog`(제작 상품 3종) · `FAQPage`(14문항). 빌드할 때 `content.ts` 값으로 생성되므로 **화면 가격/문구와 자동으로 일치** |
| Organization 보강 | `landing/index.html` | `@id`(다른 노드가 참조) · `address`(PostalAddress) · `contactPoint` · `vatID` · `knowsAbout` |
| 색인 정책 메타 | `landing/index.html` | `robots: index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` + `googlebot` |
| 공유 카드 보강 | `landing/index.html` | `og:image:type`, `twitter:image:alt` |
| 로고·아이콘 | `images/logo-512.png` · `images/logo-180.png` (원본 `cuberry-mark.webp` 에서 변환) | 구글 지식 패널용 **정사각 PNG 로고**(가로 워드마크 대신) · 홈 화면 아이콘(`apple-touch-icon`) |
| 이미지 사이트맵 | `sitemap.xml` | `image:image` 확장 — 대표 이미지·히어로 스틸 4장(존재하는 파일만) |
| 소스 경로 차단 | `robots.txt` | `/landing/` · `/docs/` · `/test/` · `/scripts/` · `/server/` · `README.md` · `package.json` · `render*.yaml` |
| 회귀 테스트 | `test/seo.mjs` (`npm run test:seo`) | JSON-LD 파싱·노드 관계·가격 변환·FAQ 일치·로봇이 읽는 글과 화면의 일치·sitemap 이미지 파일 존재·robots 규칙·아이콘 파일 존재 |

`test/seo.mjs` 는 **"화면에 보이는 값"과 "검색엔진이 읽는 값"이 같은지**를 봅니다.
예를 들어 `content.ts` 의 가격을 118만원 → 130만원으로 바꾸고 빌드를 하지 않으면 실패합니다.

---

## 3. 남은 작업 — 사람이 직접 해야 하는 것

코드로는 끝낼 수 없고, 계정 접근이 필요한 항목입니다. 위에서부터 순서대로 하면 됩니다.

| # | 할 일 | 어디서 | 확인 방법 |
| --- | --- | --- | --- |
| 1 | **Google Search Console** 에 `www.cuberry.kr` 속성 등록 | search.google.com/search-console | 도메인 속성은 DNS TXT 로 인증(`cuberry.kr` TXT 는 이미 있음 — **삭제 금지**). URL 접두어 속성은 GitHub Pages 파일 업로드로 인증 |
| 2 | **사이트맵 제출** `https://www.cuberry.kr/sitemap.xml` | Search Console → Sitemaps | 상태가 "성공"이고 검색된 URL 수가 `npm run build` 끝에 나오는 "색인 목록" 수와 같은지 |
| 3 | **네이버 서치어드바이저** 등록 + 사이트맵 제출 | searchadvisor.naver.com | 소유확인은 **HTML 파일**(`naver…html`) 권장 → `npm run seo:verify -- naver….html`. 메타 태그 방식이면 `landing/index.html` `<head>` 에 `naver-site-verification` 한 줄 추가 후 `npm run build:landing` 커밋 |
| 4 | **다음 검색등록** (daum) | register.search.daum.net | 국문 정본 `/` 만 등록 |
| 5 | **리치 결과 테스트**로 구조화 데이터 확인 | search.google.com/test/rich-results | `FAQ` · `제품/서비스` · `조직` 항목이 "감지됨" 으로 뜨는지 |
| 6 | **PageSpeed Insights** 로 Core Web Vitals 측정 | pagespeed.web.dev | 모바일 LCP 2.5초 이내(히어로 스틸 `preload` + 단일 HTML 로 이미 최적화) |
| 6b | DNS 를 못 건드릴 때 — **URL 접두어 속성 + HTML 파일** 방식 | Search Console → URL 접두어 → HTML 파일 다운로드 | 아래 3-1 참고. 파일 이름을 알려주면 저장소 루트에 추가·배포까지 처리 |
| 7 | **구글 비즈니스 프로필·소셜 링크** 확보 후 `sameAs` 채우기 | — | `landing/index.html` 의 Organization `"sameAs": []` 에 유튜브·인스타·링크드인 주소를 넣으면 지식 패널 연결이 쉬워짐 |
| 8 | **구 사이트(`old.cuberry.kr`) 처리** | AWS | 주요 페이지에서 새 사이트의 대응 주소로 301. 전환 후 3개월은 유지 |

> 3번에서 소유확인 코드를 받으면 알려주세요 — 메타 태그 삽입은 이 저장소에서 바로 처리합니다.

### 3-1. DNS 없이 인증하는 방법 — URL 접두어 속성 + HTML 파일

DNS 담당자가 따로 있거나 Route 53 접근이 어려울 때 쓰는 방식입니다. **DNS 변경 없이 저장소 파일 한 개**로 인증합니다.

**절차**

1. Search Console → **속성 추가** → **URL 접두어** → `https://www.cuberry.kr/` 입력
2. 확인 방법에서 **HTML 파일** 선택 → 파일 **다운로드**(예: `google1a2b3c4d5e6f7a8b.html`)
3. 저장소 루트에 그 파일을 추가합니다(파일 이름·내용을 발급받은 그대로):
   ```bash
   npm run seo:verify -- google1a2b3c4d5e6f7a8b.html
   # 네이버: npm run seo:verify -- naver1a2b3c4d5e6f.html
   # 내용을 직접 받은 경우: npm run seo:verify -- <파일명> --content "발급받은 내용"
   ```
4. `npm run typecheck && npm test` → 커밋·푸시 (GitHub Pages 배포 1~2분)
5. `https://www.cuberry.kr/google1a2b3c4d5e6f7a8b.html` 이 200 으로 열리고 **내용이 한 줄**인지 확인
   — 2026-10-30 현재 저장소에 등록된 실제 파일:
     · Google: **`google0e3cdf27e024491d.html`** → `google-site-verification: google0e3cdf27e024491d.html`
     · 네이버: **`naverf466949fe923d669f19bf98f6e421851.html`** → `naver-site-verification: naverf466949fe923d669f19bf98f6e421851.html`
6. Search Console → **확인** → 이어서 **Sitemaps** 에 `sitemap.xml` 제출

**왜 파일만 올리면 되는가**

| 서빙 주체 | 어떻게 열리나 |
| --- | --- |
| GitHub Pages (www.cuberry.kr) | 저장소 루트를 그대로 배포하므로 파일을 커밋하면 끝 |
| Render API 서버 | `server/index.mjs` 가 화이트리스트(`google*.html`·`naver*.html`·`yandex_*.html`·`BingSiteAuth.xml`)에 해당하는 **루트 한 단계 파일**을 서빙한다 → 나중에 도메인을 Render 로 옮겨도 인증 유지 |

**안전장치** — `scripts/site-verification.mjs` 가 파일 이름을 정규식으로 제한합니다(슬래시·점 불가).
그래서 `npm run seo:verify` 로는 저장소 밖 파일을 만들 수 없고, 서버 라우트도 같은 규칙을 씁니다.
`test/seo.mjs`(이름 허용/거부·내용·경로 탈출)와 `test/server-wiring.mjs`(실제 HTTP 200·화이트리스트 밖 404)가 이를 고정합니다.

### 3-2. 네이버 서치어드바이저 (같은 방식)

1. `searchadvisor.naver.com` → **웹마스터 도구 → 사이트 등록** → `https://www.cuberry.kr/`
2. 소유확인 방법에서 **HTML 파일** 선택 → 파일 다운로드 (예: `naver2bb706cb4277b12fe42cf37d19603ef9.html`)
3. ```bash
   npm run seo:verify -- naver2bb706cb4277b12fe42cf37d19603ef9.html
   # 발급 파일을 그대로 쓰려면: npm run seo:verify -- <파일명> --content "$(cat <내려받은 파일>)"
   ```
   네이버 파일 내용도 `naver-site-verification: <파일명>` 한 줄입니다(스크립트가 자동으로 채웁니다).
4. 커밋·푸시 → `https://www.cuberry.kr/<파일명>` 200 확인 → 서치어드바이저 **소유확인**
5. **요청 → 사이트맵 제출** 에 `https://www.cuberry.kr/sitemap.xml`
6. **요청 → 웹페이지 수집** 에서 `/` 와 `/en/` 을 한 번씩 요청(초기 반영 단축)

> 네이버는 `robots.txt` 의 `Allow: /` 를 그대로 따릅니다. 현재 `robots.txt` 는 소스·문서 경로만 막고
> 본문(`/`)·`/images/`·`/sitemap.xml` 은 열어 두었으므로 추가 설정이 필요 없습니다.

**사이트맵 주소는 반드시 `www`** — `https://www.cuberry.kr/sitemap.xml` 만 200(`application/xml`)입니다.
apex(`https://cuberry.kr/sitemap.xml`)는 AWS ELB 가 **경로를 버리고** `https://www.cuberry.kr/` 로 301 하므로
사이트맵 대신 홈페이지 HTML 을 보게 됩니다(브라우저에서 태그가 사라지고 글자만 이어져 보이는 원인).
Search Console·서치어드바이저 모두 **www 속성**에 제출하세요.

- apex 리다이렉트가 경로를 보존하지 않는 문제는 딥링크·외부 백링크에도 영향을 줍니다
  (`cuberry.kr/아무경로` → `www.cuberry.kr/`). AWS ELB 규칙을 경로·쿼리 보존형
  (`https://www.cuberry.kr#{path}`)으로 바꾸는 것을 권장합니다 — `docs/domain-setup.md` 참고.

**알아둘 점**

- 인증 파일은 **삭제하지 마세요.** 지우면 Search Console 소유권이 풀립니다(재인증 필요).
- 속성은 `https://www.cuberry.kr/` 접두어 기준이라 **`/` 아래 모든 쪽이 포함**되지만, apex(`https://cuberry.kr/`)는 별도 속성입니다. DNS 인증이 가능해지면 도메인 속성으로 옮기는 편이 깔끔합니다(기존 인증 파일은 그대로 둬도 무해).

---

## 4. 남은 작업 — 코드로 더 할 수 있는 것 (선택)

| 항목 | 지금 상태 | 하면 좋은 점 | 비용 |
| --- | --- | --- | --- |
| `VideoObject` 구조화 데이터 | 없음 | 작품 영상이 검색 결과에 썸네일과 함께 노출 | 소 — 포트폴리오 중 공개 URL 이 있는 작품만 |
| IndexNow / 네이버 수집 요청 자동화 | 없음 | 배포 직후 색인 반영 단축 | 소 — 빌드 후 스크립트 1개 |
| CMS 값과 구조화 데이터 연동 | 빌드 시점의 기본값 고정 | 어드민에서 가격을 바꾸면 JSON-LD 도 즉시 반영 | 소 — 런타임에 JSON-LD 재생성 |

---

## 5. 검증 방법

```bash
npm run test:seo        # 색인 정책·JSON-LD·로봇이 읽는 글·사이트맵·robots·아이콘
npm run test:pages      # 글마다의 쪽: 제목·설명·정본 주소·언어 짝·끊어진 링크·색인 목록 대조
npm run test:domain     # canonical·hreflang·별칭 페이지·CNAME·DNS 파일 (66건)
npm test                # 전체 (위 두 개 포함)
npm run build:landing   # landing/ → 루트 index.html 갱신 후 **커밋**
```

배포 후 손으로 확인할 것:

1. `https://www.cuberry.kr/robots.txt` · `/sitemap.xml` 이 200 인지
2. 페이지 소스에서 `application/ld+json` 이 **2블록**(회사 + 그래프)인지
3. 카카오톡·슬랙에 링크를 붙였을 때 제목·설명·이미지가 나오는지
4. `/en/` 을 열었을 때 제목·설명·`og:url` 이 영문인지, `/?lang=en` 이 `/en/` 으로 옮겨 가는지
5. Search Console → 색인 생성 → "색인된 페이지 수"가 사이트맵의 주소 수에 가까워지는지(별칭 `/kr/` 는 제외)

---

## 6. 검증 기록 — 2026-10-30 등록 완료

> 당시 기록입니다. 2027-01 에 주소 구조가 바뀌어 사이트맵의 주소 수와 영문 주소(`/en/`)가 달라졌습니다.

구글·네이버 소유확인과 사이트맵 제출을 마쳤습니다. 아래는 **실제 배포본에 요청을 보내 확인한 결과**입니다.

| 확인 항목 | 주소 | 결과 |
| --- | --- | --- |
| 구글 소유확인 파일 | `https://www.cuberry.kr/google0e3cdf27e024491d.html` | **200** · `text/html` · 54바이트 · `google-site-verification: google0e3cdf27e024491d.html` |
| 네이버 소유확인 파일 | `https://www.cuberry.kr/naverf466949fe923d669f19bf98f6e421851.html` | **200** · `text/html` · 67바이트 · `naver-site-verification: naverf466949fe923d669f19bf98f6e421851.html` |
| 사이트맵 | `https://www.cuberry.kr/sitemap.xml` | **200** · `application/xml` · URL 2개 + 이미지 4장 |
| robots | `https://www.cuberry.kr/robots.txt` | **200** · `Allow: /` · `Sitemap:` 안내 포함 |
| 영문 정본 | `https://www.cuberry.kr/?lang=en` | **200** · `text/html` |

**등록 완료 항목**

- Google Search Console — `https://www.cuberry.kr/` (URL 접두어) 소유확인 → **사이트맵 제출** → 색인 생성 요청
- 네이버 서치어드바이저 — 사이트 등록 · 소유확인 → **사이트맵 제출** → 웹페이지 수집 요청 (`/`, `/?lang=en`)

**다음 점검 시점**

| 시점 | 확인할 것 |
| --- | --- |
| 1~2일 | Search Console **페이지 → 색인 생성됨** = 2 (`/`, `/?lang=en`) · `/en/`·`/kr/` 는 noindex 라 제외가 정상 |
| 3~7일 | 서치어드바이저 **수집 현황** · 네이버에서 `큐브베리` 검색 시 노출 |
| 1주 | 리치 결과 테스트 — FAQ · 서비스/제품 · 조직 감지 여부 |
| 상시 | 인증 파일 **삭제 금지**(지우면 소유권 해제). 파일이 사라지면 `npm run test:seo` 가 먼저 실패한다 |
| 상시 | 사이트맵 제출은 **`www` 주소만** — apex 는 ELB 가 경로를 버리고 301(위 5장 참고) |
