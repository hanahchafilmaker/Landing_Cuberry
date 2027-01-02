# 글마다 주소가 있는 쪽 — 글을 더하고 고치는 방법

작품, 큐브베리 공지, 언론 보도에는 글마다 자기 주소가 있습니다. 검색엔진과 AI 검색은 이 주소 단위로 글을 찾고 인용합니다.
쪽은 사람이 직접 만들지 않습니다. **글 목록 파일(JSON)을 고치고 빌드하면** 쪽, 색인 목록, RSS가 함께 만들어집니다.

## 1. 어디를 고치나

| 하고 싶은 일 | 고칠 파일 | 생기는 주소 |
| --- | --- | --- |
| 작품 추가·수정 | `landing/pages/works.json` | `/works/{slug}/` · `/en/works/{slug}/` |
| 큐브베리 공지 추가·수정 | `landing/pages/posts.json` | `/news/{slug}/` · `/en/news/{slug}/` |
| 언론 보도 추가·수정 | `landing/pages/press.json` | `/press/{slug}/` · `/en/press/{slug}/` |
| XCONDA 허브 글 추가 | `landing/pages/hub.json` | 없음. 허브 원문(hub.xconda.ai)으로 연결합니다 |
| 회사 정보, 회사 질문 | `landing/pages/company.json` | `/company/` · `/faq/` |
| 쪽의 모양 | `assets/site.css` | |

글자 값은 `["한국어", "English"]` 순서로 두 개를 적습니다.

**직접 고치지 않는 파일** (빌드할 때마다 덮어씁니다): `index.html`, `en/`, `works/`, `news/`, `press/`, `company/`, `faq/`,
`privacy/`, `terms/`, `sitemap.xml`, `feed.xml`, `robots.txt`, `llms.txt`

## 2. 예시: 공지 하나 더하기

`landing/pages/posts.json` 의 목록에 아래 덩어리를 하나 더합니다. 순서는 상관없습니다. 화면에는 최신 날짜순으로 나옵니다.

```json
{
  "slug": "example-notice",
  "tabs": ["notice"],
  "date": "2027-02-01",
  "modified": "2027-02-01",
  "kind": ["안내", "Notice"],
  "title": ["공지 제목", "Notice title"],
  "desc": ["검색 결과에 보일 한두 문장 요약", "One or two sentences shown in search results."],
  "body": [
    ["첫 문단", "First paragraph"],
    ["둘째 문단", "Second paragraph"]
  ],
  "works": []
}
```

```bash
npm run build       # 쪽과 색인 목록을 다시 만듭니다
npm run test:pages  # 끊어진 링크, 빠진 제목 등을 검사합니다
git add -A          # 만들어진 쪽까지 함께 커밋합니다
```

배포되면 `https://www.cuberry.kr/news/example-notice/` 로 열립니다.

## 3. 지켜야 할 것

- **한 번 공개한 `slug` 는 바꾸지 않습니다.** 주소가 바뀌면 검색 순위와 다른 곳에 걸린 링크가 끊어집니다. 제목만 고치세요.
- `slug` 는 영어 소문자, 숫자, 빼기(-)만 씁니다. 다르면 빌드가 멈추고 이유를 알려 줍니다.
- 내용을 고치면 `modified` 를 그날 날짜로 바꿉니다. 회사 정보를 고치면 `company.json` 의 `updated` 를 바꿉니다.
- 언론 기사는 본문을 옮겨 적지 않습니다. 짧은 소개를 직접 쓰고 `url` 로 원문에 연결합니다. 허브 글도 마찬가지입니다.
- `press.json` 의 `index: false` 는 내용이 겹치는 기사입니다. 쪽은 열리지만 색인 목록에는 넣지 않습니다.
- 확인된 사실만 적습니다. 예정이면 "예정"이라고 씁니다.

## 4. 관리자 화면과의 관계

첫 화면의 작품·상품·팀·FAQ 는 지금처럼 관리자 화면(`/admin-v2`)에서 고칩니다. **글마다의 쪽은 관리자 화면과 아직 연결되어 있지 않아**
위 JSON 파일을 고쳐야 바뀝니다. 작품 정보를 바꿀 때는 두 곳을 함께 확인하세요.

## 5. 예전 주소

| 예전 주소 | 지금 |
| --- | --- |
| `/?lang=en` | `/en/` 으로 옮겨 감 |
| `/?lang=ko`, `/kr/` | `/` |
| `/#works`, `/#news` 등 | 그대로 동작 |
