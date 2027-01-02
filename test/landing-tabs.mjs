// 콘텐츠 탭 동작 검증 (jsdom · 실제 빌드 번들을 그대로 돌린다)
//
// 2026-10-14 대표님 요청: "탭을 나눠서 보고 싶다"
// 긴 한 페이지를 여섯 탭(회사 · 작품 · 사업 · 제작 기술 · 소식 · 문의)으로 나눈 뒤,
//   [1] 첫 화면은 지금까지와 같다 (회사 탭 = 히어로부터)
//   [2] 탭을 누르면 화면이 바뀌고 주소에 해시가 남는다 (#works …)
//   [3] 그 해시로 바로 들어오면 그 탭이 켜진다 (공유·북마크·뒤로가기)
//   [4] 상단 메뉴·본문 앵커도 같은 규칙으로 탭을 켠다
//   [5] 영어 화면에서는 탭 이름도 영어
//   [6] 키보드 ←/→ 로도 옮길 수 있다
//   [7] 내용은 DOM 에 그대로 남는다 — 검색엔진·CMS·기존 테스트가 그대로 동작해야 한다
//   [8] 접근성 배선(role/aria)이 맞는다
//
// 실행: npm run test:tabs  (jsdom 필요 · npm test 에 포함)
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM, VirtualConsole } from "jsdom";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(path.join(ROOT, "index.html"), "utf8");
const moduleTag = '<script type="module" crossorigin>';
const bundleStart = source.indexOf(moduleTag) + moduleTag.length;
const bundleEnd = source.indexOf("</script>", bundleStart);
if (bundleStart < moduleTag.length || bundleEnd < 0) {
  throw new Error("index.html의 인라인 React 번들을 찾지 못했습니다. (npm run build)");
}
const bundle = source.slice(bundleStart, bundleEnd);

/** 탭 정의 (landing/src/tabs/config.ts 와 같아야 한다) */
const TABS = [
  { id: "about", ko: "회사", en: "Company", href: "#top", sections: ["top", "sectors", "what", "founder", "history", "patents"] },
  { id: "studio", ko: "작품", en: "Work", href: "#works", sections: ["works", "team", "process"] },
  { id: "business", ko: "사업", en: "Services", href: "#business", sections: ["business", "pricing"] },
  { id: "xconda", ko: "제작 기술", en: "Technology", href: "#lab", sections: ["lab"] },
  { id: "news", ko: "소식", en: "News", href: "#news", sections: ["news", "media-kit"] },
  { id: "contact", ko: "문의", en: "Contact", href: "#contact", sections: ["faq", "contact"] },
];
const OFFICIAL = "https://www.cuberry.kr/";

let failures = 0;
let checks = 0;
const show = (value) => (typeof value === "object" && value !== null ? JSON.stringify(value) : String(value));
function expect(label, actual, wanted) {
  checks += 1;
  if (JSON.stringify(actual) !== JSON.stringify(wanted)) {
    failures += 1;
    console.error(`  ✗ ${label}\n      기대: ${show(wanted)}\n      실제: ${show(actual)}`);
  } else {
    console.log(`  ✓ ${label}`);
  }
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function until(label, check, timeout = 5000) {
  const started = Date.now();
  while (!check()) {
    if (Date.now() - started > timeout) throw new Error(`${label} 시간 초과`);
    await sleep(25);
  }
}
const text = (node) => node?.textContent.replace(/\s+/g, " ").trim() ?? "";
/** 탭 버튼은 숫자(01)와 이름이 붙어 있어(textContent 는 "01회사") 공백을 지우고 비교한다 */
const flat = (value) => String(value ?? "").replace(/\s+/g, "");

/** 랜딩을 실제로 띄운다. 주소(route 는 "" 또는 "en/", hash)·CMS 값만 바꿔 첫 화면을 재현한다. */
async function renderLanding({ route = "", hash = "", cms = null } = {}) {
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (error) => {
    if (!/Could not load|Not implemented: navigation|Not implemented: window\.scroll/.test(error.message)) console.error(error);
  });
  const dom = new JSDOM(
    '<!doctype html><html lang="ko" data-cms-native="1"><head><meta name="description" content="" /><title>·</title></head><body><div id="root"></div></body></html>',
    {
      url: `${OFFICIAL}${route}${hash}`,
      runScripts: "dangerously",
      pretendToBeVisual: true,
      virtualConsole,
      beforeParse(window) {
        Object.defineProperty(window.navigator, "language", { value: "ko-KR", configurable: true });
        Object.defineProperty(window.navigator, "languages", { value: ["ko-KR"], configurable: true });
        window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
        window.scrollTo = () => {};
        window.open = () => null;
        window.fetch = async () => ({ ok: true, json: async () => cms ?? {} });
      },
    },
  );
  dom.window.eval(bundle);
  await until("React 렌더", () => dom.window.document.querySelector('[role="tablist"]'));
  await until("탭 상태 확정", () => dom.window.document.querySelector('[role="tabpanel"]'));
  return dom;
}

const tabs = (document) => [...document.querySelectorAll('[role="tab"]')];
const panels = (document) => [...document.querySelectorAll('[role="tabpanel"]')];
const selectedTab = (document) => tabs(document).find((node) => node.getAttribute("aria-selected") === "true");
const visiblePanels = (document) => panels(document).filter((node) => !node.hasAttribute("hidden"));
const hiddenPanels = (document) => panels(document).filter((node) => node.hasAttribute("hidden"));
const panelOf = (document, id) => document.getElementById(`panel-${id}`);
const tabOf = (document, id) => document.getElementById(`tab-${id}`);

console.log("\n[1] 기본 상태 — 회사 탭이 켜져 있고, 첫 화면은 히어로 그대로");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  expect("탭 6개", tabs(document).map(text).map(flat), TABS.map((tab, index) => flat(`0${index + 1} ${tab.ko}`)));
  expect("켜진 탭", selectedTab(document)?.getAttribute("data-tab"), "about");
  expect("보이는 패널", visiblePanels(document).map((node) => node.id), ["panel-about"]);
  expect("감춘 패널", hiddenPanels(document).length, 5);
  expect("첫 화면에 히어로", Boolean(document.querySelector("#top h1")), true);
  // 데스크톱 상단 메뉴(첫 번째 nav)와 탭 이름이 같은 문구를 쓰는지 — 모바일 메뉴는 숫자가 붙는다.
  const headerNav = [...document.querySelector("header nav[aria-label]").querySelectorAll("a")].map(text);
  expect("상단 메뉴 이름 = 탭 이름", headerNav, TABS.map((tab) => tab.ko));
  dom.window.close();
}

console.log("\n[2] 탭 클릭 — 화면 전환 + 주소 해시 + aria-selected");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  tabOf(document, "studio").click();
  await until("작품 탭", () => selectedTab(document)?.getAttribute("data-tab") === "studio");
  expect("보이는 패널", visiblePanels(document).map((node) => node.id), ["panel-studio"]);
  expect("주소 해시", dom.window.location.hash, "#works");
  expect("회사 탭은 미선택", tabOf(document, "about").getAttribute("aria-selected"), "false");
  expect("작품 내용이 화면에", Boolean(document.querySelector("#works h2, #works h3, #works article")), true);

  tabOf(document, "contact").click();
  await until("문의 탭", () => selectedTab(document)?.getAttribute("data-tab") === "contact");
  expect("문의 탭 해시", dom.window.location.hash, "#contact");
  expect("문의 폼이 보이는 패널 안", Boolean(panelOf(document, "contact")?.querySelector("form")), true);
  expect("히어로는 감춘 패널로", Boolean(panelOf(document, "about")?.querySelector("#top h1")), true);
  dom.window.close();
}

console.log("\n[3] 해시로 바로 열기 — 공유·북마크·새로고침");
for (const [hash, id] of [["#works", "studio"], ["#business", "business"], ["#lab", "xconda"], ["#news", "news"], ["#contact", "contact"], ["#history", "about"], ["#team", "studio"], ["#faq", "contact"]]) {
  const dom = await renderLanding({ hash });
  const { document } = dom.window;
  expect(`${hash} → ${id} 탭`, selectedTab(document)?.getAttribute("data-tab"), id);
  expect(`${hash} 패널만 보임`, visiblePanels(document).map((node) => node.id), [`panel-${id}`]);
  dom.window.close();
}

console.log("\n[4] 상단 메뉴·본문 앵커 — 숨은 탭의 섹션이면 탭을 켜고 이동");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  const menuLink = [...document.querySelectorAll('header nav[aria-label] a')].find((link) => text(link) === "제작 기술");
  expect("상단 메뉴에 제작 기술", Boolean(menuLink), true);
  const externalCtas = [...document.querySelectorAll('header a[href="https://www.xconda.ai/"]')];
  expect("데스크톱·모바일 XCONDA 시작 버튼", externalCtas.length, 2);
  expect("시작 버튼은 안전한 새 창으로 열기", externalCtas.every((link) => link.target === "_blank" && link.rel.includes("noopener") && link.rel.includes("noreferrer")), true);
  expect("메뉴의 제작 기술 탭은 사이트 내부 이동 유지", menuLink.getAttribute("href"), "#lab");
  menuLink.click();
  await until("제작 기술 탭", () => selectedTab(document)?.getAttribute("data-tab") === "xconda");
  expect("주소 해시", dom.window.location.hash, "#lab");
  dom.window.close();
}
{
  // 히어로의 "문의" CTA(#contact) 처럼 본문 안 앵커도 같은 규칙을 따른다.
  const dom = await renderLanding();
  const { document } = dom.window;
  const cta = document.querySelector('#top a[href="#contact"]');
  expect("히어로에 문의 앵커", Boolean(cta), true);
  cta.click();
  await until("문의 탭으로 전환", () => selectedTab(document)?.getAttribute("data-tab") === "contact");
  expect("문의 탭 해시", dom.window.location.hash, "#contact");
  dom.window.close();
}

console.log("\n[5] 영어 화면 — 탭 이름도 영어");
{
  const dom = await renderLanding({ route: "en/" });
  const { document } = dom.window;
  await until("영어 적용", () => document.documentElement.getAttribute("lang") === "en");
  expect("탭 이름", tabs(document).map(text).map(flat), TABS.map((tab, index) => flat(`0${index + 1} ${tab.en}`)));
  expect("영어 화면에 한국어 탭 이름 없음", /회사|작품|사업|제작 기술|소식/.test(text(document.querySelector('[role="tablist"]'))), false);
  dom.window.close();
}

console.log("\n[6] 키보드 — ←/→ 이동");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  const press = (key) => tabOf(document, selectedTab(document).getAttribute("data-tab"))
    .dispatchEvent(new dom.window.KeyboardEvent("keydown", { key, bubbles: true }));
  press("ArrowRight");
  await until("다음 탭", () => selectedTab(document)?.getAttribute("data-tab") === "studio");
  expect("오른쪽 → 작품", dom.window.location.hash, "#works");
  expect("포커스도 함께 이동", document.activeElement?.id, "tab-studio");
  press("ArrowLeft");
  await until("이전 탭", () => selectedTab(document)?.getAttribute("data-tab") === "about");
  press("End");
  await until("마지막 탭", () => selectedTab(document)?.getAttribute("data-tab") === "contact");
  expect("End → 문의", dom.window.location.hash, "#contact");
  dom.window.close();
}

console.log("\n[7] 내용은 DOM 에 남는다 — 검색엔진·CMS·기존 테스트 대응");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  const sections = TABS.flatMap((tab) => tab.sections).filter((id) => id !== "media-kit");
  const missing = sections.filter((id) => !document.getElementById(id));
  expect("모든 섹션이 DOM 에 있음", missing, []);
  // 감춘 탭의 문구도 문서에는 남아 있어야 한다(크롤러·CMS 값 반영·기존 테스트).
  expect("감춘 탭(사업)의 상품 섹션 존재", Boolean(document.querySelector("#pricing")), true);
  expect("감춘 탭(문의)의 FAQ 문구가 DOM 에 있음", text(document.querySelector("#faq")).includes("자주 묻는"), true);
  expect("패널은 내용을 지우지 않고 hidden 만 쓴다", hiddenPanels(document).every((node) => node.childElementCount > 0), true);
  dom.window.close();
}

console.log("\n[8] 접근성 배선");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  const list = document.querySelector('[role="tablist"]');
  expect("탭 목록 이름", list.getAttribute("aria-label"), "콘텐츠 탭");
  expect(
    "aria-controls ↔ 패널 id",
    tabs(document).map((tab) => tab.getAttribute("aria-controls")),
    ["panel-about", "panel-studio", "panel-business", "panel-xconda", "panel-news", "panel-contact"],
  );
  expect(
    "패널이 탭을 가리킴",
    panels(document).map((panel) => panel.getAttribute("aria-labelledby")),
    ["tab-about", "tab-studio", "tab-business", "tab-xconda", "tab-news", "tab-contact"],
  );
  expect("선택된 탭만 tab 순서에 포함", tabs(document).map((tab) => tab.tabIndex), [0, -1, -1, -1, -1, -1]);
  expect("숨은 패널은 hidden 속성으로", panels(document).map((panel) => panel.hasAttribute("hidden")), [false, true, true, true, true, true]);
  expect("화면 낭독기용 현재 탭 안내", text(document.querySelector('[aria-live="polite"]')), "현재 탭: 회사");
  dom.window.close();
}

console.log("\n[9] 고정 배치 — 헤더 아래에 붙고, 이동한 섹션이 가리지 않게");
{
  // jsdom 은 레이아웃을 계산하지 않으므로, 실제 배포되는 CSS·마크업 배선을 확인한다.
  // (높이는 useStickyOffset 이 화면에서 재어 --header-height · --tab-top · --anchor-offset 에 넣는다)
  const css = readFileSync(path.join(ROOT, "landing", "src", "index.css"), "utf8");
  const hook = readFileSync(path.join(ROOT, "landing", "src", "hooks", "useStickyOffset.ts"), "utf8");
  expect("빌드된 번들에 탭 바 스타일", /\.tabbar\s*\{/.test(source), true);
  expect("탭 바는 헤더 아래에 고정", /\.tabbar\s*\{[^}]*position:\s*sticky/.test(css) && /\.tabbar\s*\{[^}]*top:\s*var\(--tab-top/.test(css), true);
  expect("본문 위쪽 여백 = 헤더 높이", /main\s*\{[^}]*padding-top:\s*var\(--header-height/.test(css), true);
  expect("섹션 이동 여백 = 헤더 + 탭 바", /section\[id\]\s*\{[^}]*scroll-margin-top:\s*var\(--anchor-offset/.test(css), true);
  expect("높이를 화면에서 잰다", /offsetHeight/.test(hook) && /--header-height/.test(hook) && /--anchor-offset/.test(hook), true);

  const dom = await renderLanding();
  const { document } = dom.window;
  expect("탭 바에 측정용 표식(data-tabbar)", Boolean(document.querySelector("[data-tabbar]")), true);
  expect("탭 바가 본문 첫 요소", document.getElementById("main-content").firstElementChild.hasAttribute("data-tabbar"), true);
  dom.window.close();
}

console.log("\n[11] 소식 — 탭 4개, 공지 세부 분류, 최신순, 글마다의 주소");
for (const [route, labels, noticeLabels] of [
  ["", ["전체", "공지", "언론·홍보", "블로그"], ["전체", "큐브베리 공지", "XCONDA 공지"]],
  ["en/", ["All", "Notices", "Press", "Blog"], ["All", "CUBEBERRY Notices", "XCONDA Notices"]],
]) {
  const dom = await renderLanding({ route });
  const { document } = dom.window;
  const nameOf = (node) => node.firstChild.textContent;
  const rows = () => [...document.querySelectorAll("[data-news-list] a")];
  const click = async (selector) => { document.querySelector(selector).click(); await sleep(30); };
  expect(`/${route} 탭 이름`, [...document.querySelectorAll("[data-news-tab]")].map(nameOf), labels);
  const dates = rows().map((row) => row.querySelector("time").dateTime);
  expect("최신 날짜순", dates, [...dates].sort().reverse());
  expect("처음에는 10개만 보이고 나머지 주소도 HTML 에 있음", [rows().filter((row) => !row.hidden).length, rows().length > 10], [10, true]);
  await click("[data-news-more]");
  expect("더 보기 → 모두 보임", rows().every((row) => !row.hidden), true);
  await click('[data-news-tab="notice"]');
  expect("공지 세부 분류", [...document.querySelectorAll("[data-notice-tab]")].map(nameOf), noticeLabels);
  const total = rows().length;
  await click('[data-notice-tab="notice"]');
  const own = rows();
  expect("큐브베리 공지는 우리 쪽으로", own.length > 0 && own.every((row) => /^news\/[a-z0-9-]+\/$/.test(row.getAttribute("href"))), true);
  const ownCount = own.length;
  await click('[data-notice-tab="xnotice"]');
  expect("XCONDA 공지는 허브 원문으로", rows().every((row) => row.href.startsWith("https://hub.xconda.ai/notice/") && row.target === "_blank"), true);
  expect("두 분류의 합 = 공지 전체", ownCount + rows().length, total);
  await click('[data-news-tab="blog"]');
  expect("블로그는 허브 원문으로", rows().every((row) => row.href.startsWith("https://hub.xconda.ai/post/")), true);
  expect("작품 소개 쪽 10개로 가는 링크", document.querySelectorAll('[data-work-pages] a[href^="works/"][href$="/"]').length, 11);
  dom.window.close();
}

console.log("\n[10] 특허 — 등록 4건·가출원 자료 1건과 공개용 증빙 이미지");
{
  const dom = await renderLanding();
  const { document } = dom.window;
  const cards = [...document.querySelectorAll("#patents article")];
  const expected = [
    ["등록", "제10-3036790호", "images/patent-3036790.webp"],
    ["등록", "제10-3002930호", "images/patent-3002930.webp"],
    ["등록", "제10-2752198호", "images/patent-2752198.webp"],
    ["등록", "제10-1754524호", "images/patent-1754524.webp"],
    ["가출원", "가출원서", "images/patent-provisional.webp"],
  ];
  expect("카드 수", cards.length, 5);
  expect("순서·상태·번호", cards.map((card) => [text(card.querySelector("span")), text(card.querySelector("span.font-mono.text-mute"))]), expected.map(([state, number]) => [state, number]));
  expect("각 서류의 이미지와 확대 링크 일치", cards.map((card) => [card.querySelector("img")?.getAttribute("src"), card.querySelector("a")?.getAttribute("href")]), expected.map(([, , image]) => [image, image]));
  expect("이미지 링크 접근성과 새 창", cards.every((card) => {
    const link = card.querySelector("a");
    return link?.getAttribute("aria-label")?.includes("증빙 이미지 크게 보기") && link.target === "_blank" && link.rel.includes("noopener") && link.rel.includes("noreferrer");
  }), true);
  expect("가출원 날짜는 서류 표기일로 구분", text(cards[4]).includes("서류 표기일 · 2025.02.26"), true);
  expect("숫자 요약에 등록 4건", text(document.querySelector('section[aria-label="숫자 요약"]')).includes("4 건특허 등록 · 가출원 자료 1건 별도"), true);
  expect("개인정보 가림 안내", text(document.querySelector("#patents")).includes("개인정보 보호를 위해 일부 내용을 가렸습니다."), true);
  expect("5개 로컬 WebP 파일 존재", expected.every(([, , image]) => {
    const bytes = readFileSync(path.join(ROOT, image));
    return bytes.length > 1000 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  }), true);
  dom.window.close();
}

console.log(`\n결과: ${checks - failures}/${checks} 통과`);
if (failures) {
  console.error(`${failures}건 실패`);
  process.exit(1);
}
