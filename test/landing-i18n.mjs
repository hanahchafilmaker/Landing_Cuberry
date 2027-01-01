// 한영 자동 번역 동작 검증 (jsdom)
//
//   [시나리오 A] 한국어 브라우저 → 한국어 화면, KO 선택 상태
//   [시나리오 B] 영어 브라우저 → 자동으로 영어 화면 (한국어가 남지 않는지 전수 확인)
//   [시나리오 C] KO/EN 토글 → 화면·<html lang>·제목·주소(?lang=)·저장값이 함께 바뀐다
//   [시나리오 D] 저장된 선택 > 브라우저 언어, ?lang= > 저장된 선택
//   [시나리오 E] 어드민에서 저장한 한국어 CMS 값도 사전으로 번역, 사전에 없으면 원문 유지
//
// 실행: npm run test:i18n  (jsdom 필요: npm i -D jsdom, 저장소 devDependencies 에 포함)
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

const HANGUL = /[\uAC00-\uD7A3]/g;
/** 영어 화면에서도 일부러 한국어로 남기는 문구 (i18n/messages.ts 의 koOnly) */
const KEEP_KOREAN = ["큐브베리"];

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

const text = (node) => node?.textContent.replace(/\s+/g, " ").trim() ?? "";
async function until(label, check, timeout = 5000) {
  const started = Date.now();
  while (!check()) {
    if (Date.now() - started > timeout) throw new Error(`${label} 시간 초과`);
    await sleep(25);
  }
}

/** 화면에 남아 있는 한국어를 모은다 (본문 + alt·aria-label·placeholder·title). */
function leftoverKorean(document) {
  const found = new Set();
  const push = (value) => {
    // 일부러 남긴 문구(국문 브랜드 표기 등)를 지운 뒤에도 한국어가 남는지 본다.
    const remainder = KEEP_KOREAN.reduce((acc, keep) => acc.split(keep).join(""), String(value));
    // 남은 한국어를 앞뒤 문맥과 함께 담아 어느 문구인지 바로 알 수 있게 한다.
    for (const match of remainder.matchAll(/\S{0,24}[\uAC00-\uD7A3]+\S{0,24}/g)) found.add(match[0]);
  };
  push(document.body.textContent);
  for (const node of document.querySelectorAll("[alt], [aria-label], [placeholder], [title]")) {
    for (const attribute of ["alt", "aria-label", "placeholder", "title"]) {
      const value = node.getAttribute(attribute);
      if (value) push(value);
    }
  }
  return [...found];
}

/**
 * 랜딩을 실제로 띄운다.
 * navigator 언어·저장값·주소(?lang=)·어드민 저장값(CMS)을 지정해 첫 화면을 재현한다.
 */
async function renderLanding({ language = "ko-KR", stored = null, search = "", cms = null } = {}) {
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (error) => {
    if (!/Could not load|Not implemented: navigation/.test(error.message)) console.error(error);
  });
  const dom = new JSDOM(
    '<!doctype html><html lang="ko" data-cms-native="1"><head>' +
      '<meta name="description" content="" />' +
      '<link rel="canonical" href="https://www.cuberry.kr/" />' +
      '<meta property="og:url" content="https://www.cuberry.kr/" />' +
      '<meta property="og:locale" content="ko_KR" />' +
      '<meta property="og:locale:alternate" content="en_US" />' +
      "<title>·</title></head><body><div id=\"root\"></div></body></html>",
    {
      url: `https://hanahchafilmaker.github.io/Landing_Cuberry/${search}`,
      runScripts: "dangerously",
      pretendToBeVisual: true,
      virtualConsole,
      beforeParse(window) {
        Object.defineProperty(window.navigator, "language", { value: language, configurable: true });
        Object.defineProperty(window.navigator, "languages", { value: [language], configurable: true });
        window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
        window.scrollTo = () => {};
        window.open = () => null;
        window.fetch = async () => ({ ok: true, json: async () => cms ?? {} });
        if (stored) window.localStorage.setItem("cuberry:lang", stored);
      },
    },
  );
  if (cms) dom.window.CuberryContent = cms;
  dom.window.eval(bundle);
  await until("React 렌더", () => dom.window.document.querySelector("#top h1"));
  // 언어·제목·주소는 마운트 직후 effect 에서 맞춰지므로 그것까지 기다린다.
  await until("언어 적용", () => dom.window.document.documentElement.hasAttribute("data-lang"));
  return dom;
}

const navLabels = (document) => [...document.querySelectorAll('header nav[aria-label] a')].map(text);
/** 상품 카드의 가격 옆 길이 표기 (예: 15s · up to 5 cuts) */
const priceDuration = (document) =>
  text(document.querySelector("#pricing article .flex.items-baseline span.font-mono"));
/** 푸터에서 특정 단어가 들어간 줄 찾기 */
const footerLine = (document, needle) =>
  [...document.querySelectorAll("footer span")].map(text).find((line) => line.includes(needle)) ?? "";
const toggle = (document) => document.querySelector("header [data-lang-toggle]");
/** 검색엔진용 정본(canonical·og:url) 과 공유 언어권(og:locale) */
const SITE = "https://www.cuberry.kr";
const canonicalOf = (document) => document.querySelector('link[rel="canonical"]')?.getAttribute("href");
const ogUrlOf = (document) => document.querySelector('meta[property="og:url"]')?.getAttribute("content");
const ogLocaleOf = (document) => [
  document.querySelector('meta[property="og:locale"]')?.getAttribute("content"),
  document.querySelector('meta[property="og:locale:alternate"]')?.getAttribute("content"),
];

console.log("\n[i18n] A. 한국어 브라우저 → 한국어 화면");
{
  const dom = await renderLanding({ language: "ko-KR" });
  const { document } = dom.window;
  expect("내비 메뉴", navLabels(document).slice(0, 6), ["회사", "작품", "사업", "제작 기술", "소식", "문의"]);
  expect("연혁 제목", text(document.querySelector("#history h2")), "연혁");
  expect("문의 폼 라벨", text(document.querySelector('#contact label span')), "문의 유형 *");
  expect("<html lang>", document.documentElement.getAttribute("lang"), "ko");
  expect("제목에 국문 브랜드", document.title.includes("큐브베리"), true);
  expect("KO 버튼이 선택됨", toggle(document)?.querySelector('[lang="ko"]')?.getAttribute("aria-pressed"), "true");
  expect("EN 버튼은 미선택", toggle(document)?.querySelector('[lang="en"]')?.getAttribute("aria-pressed"), "false");
  expect("canonical = 국문 정본", canonicalOf(document), `${SITE}/`);
  expect("og:url = 국문 정본", ogUrlOf(document), `${SITE}/`);
  expect("og:locale = ko_KR · en_US", ogLocaleOf(document), ["ko_KR", "en_US"]);
  dom.window.close();
}

console.log("\n[i18n] B. 영어 브라우저 → 자동으로 영어 화면");
{
  const dom = await renderLanding({ language: "en-US" });
  const { document } = dom.window;
  expect("내비 메뉴", navLabels(document).slice(0, 6), ["Company", "Work", "Services", "Technology", "News", "Contact"]);
  expect("히어로 상담 CTA", text(document.querySelector('#top a[href="#contact"]')), "Discuss a project");
  expect("히어로 포트폴리오 CTA", text(document.querySelector('#top a[href="#works"]')), "View our work");
  // 포트폴리오는 작품중심(기본) · 광고 · 기타 3분류 — 전체 탭은 없다(2026-10-29 대표님 지시).
  const portfolioTabs = [...document.querySelectorAll("#works [data-portfolio-tab]")];
  expect("포트폴리오 3분류", portfolioTabs.map((node) => text(node.querySelector("span span"))), ["Original works", "Commercial", "Other"]);
  expect("기본 탭은 작품중심", portfolioTabs[0].getAttribute("aria-pressed"), "true");
  expect("카드 분류 칩", text(document.querySelector("#works article span.font-mono")), "AI ANIMATION SERIES");
  // 더 보기 동작은 카드가 6장을 넘는 '기타' 탭에서 확인한다.
  portfolioTabs[2].click();
  await until("기타 탭 열기", () => document.querySelectorAll("#works article").length === 6);
  const initialCards = document.querySelectorAll("#works article").length;
  expect("한 번에 6장까지", initialCards, 6);
  const moreProjects = [...document.querySelectorAll("#works button")].find((button) => text(button).includes("Load more projects"));
  // 작품 수는 CMS 값에 따라 달라지므로(2026-10-28 모션그래픽 장르 제외) 버튼이 알려주는 남은 수로 계산한다.
  const remaining = Number((text(moreProjects) || "").match(/\+(\d+)$/)?.[1]);
  expect("포트폴리오 추가 로드 버튼", text(moreProjects), `Load more projects+${remaining}`);
  expect("추가 로드 수가 1 이상", remaining > 0, true);
  moreProjects?.click();
  await until("추가 작품 렌더", () => document.querySelectorAll("#works article").length === initialCards + remaining);
  expect("섹션 제목(연혁)", text(document.querySelector("#history h2")), "Milestones");
  expect("숫자 요약 라벨", document.querySelector('section[aria-label="Key numbers"]') !== null, true);
  expect("특허 상태", text(document.querySelector("#patents article span")), "Registered");
  expect("특허 번호 규칙 변환", text(document.querySelector("#patents article span.font-mono.text-mute")), "No. 10-3036790");
  const provisional = document.querySelector('#patents article a[href="images/patent-provisional.webp"]')?.closest("article");
  expect("가출원 상태와 서류 날짜 번역", text(provisional).includes("Provisional application") && text(provisional).includes("Document date · 2025.02.26"), true);
  expect("증빙 이미지 확대 링크 번역", provisional?.querySelector("a")?.getAttribute("aria-label")?.startsWith("View the evidence image for "), true);
  expect("상품 이름", text(document.querySelector("#pricing article h3")), "Short-form AI ad");
  expect("금액 규칙 변환", text(document.querySelector("#pricing article span.text-\\[38px\\]")), "from ₩1,180,000");
  expect("길이 규칙 변환", priceDuration(document), "15s · up to 5 cuts");
  expect("FAQ 질문", text(document.querySelector("#faq button[aria-expanded] span.flex-1")), "Can you deliver a polished video without live-action shooting?");
  expect("문의 폼 라벨", text(document.querySelector('#contact label span')), "Inquiry type *");
  expect("푸터 법인 정보", footerLine(document, "CEO"), "CUBEBERRY Inc. · CEO Lee Jin-seo");
  expect("<html lang>", document.documentElement.getAttribute("lang"), "en");
  expect("제목", document.title, "CUBEBERRY | AI dramas and brand films by broadcast professionals");
  expect("EN 버튼이 선택됨", toggle(document)?.querySelector('[lang="en"]')?.getAttribute("aria-pressed"), "true");
  expect("번역되지 않은 한국어가 없음", leftoverKorean(document), []);
  expect("주소에는 아직 언어 파라미터가 없음", dom.window.location.search, "");
  // 브라우저 언어로 영어가 되어도 주소는 `/` 이므로 정본도 `/` 를 유지한다.
  // (정본이 화면 언어를 따라가면 영어 브라우저로 들어온 크롤러가 국문 홈을 `/?lang=en` 으로 넘겨버린다.)
  expect("canonical 은 주소를 따름(/)", canonicalOf(document), `${SITE}/`);
  expect("og:locale 은 화면 언어(en_US)", ogLocaleOf(document), ["en_US", "ko_KR"]);
  dom.window.close();
}

console.log("\n[i18n] C. KO/EN 토글 → 화면·언어 속성·주소·저장값이 함께 바뀐다");
{
  const dom = await renderLanding({ language: "ko-KR" });
  const { document } = dom.window;
  const en = toggle(document).querySelector('[lang="en"]');
  en.click();
  await until("영어 전환", () => text(document.querySelector("#history h2")) === "Milestones");
  expect("내비 메뉴", navLabels(document).slice(0, 2), ["Company", "Work"]);
  expect("<html lang>", document.documentElement.getAttribute("lang"), "en");
  expect("제목", document.title, "CUBEBERRY | AI dramas and brand films by broadcast professionals");
  expect("주소에 ?lang=en", dom.window.location.search, "?lang=en");
  expect("선택 저장", dom.window.localStorage.getItem("cuberry:lang"), "en");
  expect("영어 화면에 한국어 없음", leftoverKorean(document), []);
  // 영문은 별도 정본을 가진다 — canonical 이 `/` 로 남으면 구글이 영문을 국문 중복으로 보고 색인하지 않는다.
  expect("canonical = 영문 정본", canonicalOf(document), `${SITE}/?lang=en`);
  expect("og:url = 영문 정본", ogUrlOf(document), `${SITE}/?lang=en`);
  expect("og:locale = en_US · ko_KR", ogLocaleOf(document), ["en_US", "ko_KR"]);

  const ko = toggle(document).querySelector('[lang="ko"]');
  ko.click();
  await until("한국어 복귀", () => text(document.querySelector("#history h2")) === "연혁");
  expect("<html lang> 되돌림", document.documentElement.getAttribute("lang"), "ko");
  expect("주소 ?lang=ko", dom.window.location.search, "?lang=ko");
  expect("선택 저장", dom.window.localStorage.getItem("cuberry:lang"), "ko");
  // 국문 정본은 `/?lang=ko` 가 아니라 `/` 하나로 모은다(사이트맵·hreflang 과 동일).
  expect("canonical 은 국문 정본(/)으로 복귀", canonicalOf(document), `${SITE}/`);
  expect("og:locale = ko_KR · en_US", ogLocaleOf(document), ["ko_KR", "en_US"]);
  dom.window.close();
}

console.log("\n[i18n] D. 우선순위 — 주소 > 저장값 > 브라우저 언어");
{
  const stored = await renderLanding({ language: "en-US", stored: "ko" });
  expect("저장된 한국어가 브라우저(영어)보다 우선", navLabels(stored.window.document)[0], "회사");
  stored.window.close();

  const query = await renderLanding({ language: "ko-KR", stored: "ko", search: "?lang=en" });
  expect("주소의 ?lang=en 이 저장값보다 우선", navLabels(query.window.document)[0], "Company");
  expect("주소로 지정한 언어도 기억됨", query.window.localStorage.getItem("cuberry:lang"), "en");
  expect("?lang=en 으로 들어오면 영문 정본", canonicalOf(query.window.document), `${SITE}/?lang=en`);
  query.window.close();

  const short = await renderLanding({ language: "en", search: "?lang=ko" });
  expect("?lang=ko 는 영어 브라우저에서도 한국어", navLabels(short.window.document)[0], "회사");
  short.window.close();
}

console.log("\n[i18n] E. 어드민 저장값(CMS)도 같은 사전으로 번역");
{
  const cms = {
    settings: { heroSubtitle: "관리자가 저장한 소개 문장입니다.", heroNote: "IR · 취재 · 제휴 문의" },
    faqs: [
      { id: 1, question: "큐브베리는 어떤 기업인가요?", answer: "방송 전문가들이 이끄는 AI 콘텐츠 기업입니다." },
      { id: 2, question: "새로 추가한 질문입니다.", answer: "아직 사전에 없는 답변." },
    ],
    services: [{ id: 7, name: "관리형 숏폼", price: "39만원~", duration: "20초 · 6컷" }],
  };
  const dom = await renderLanding({ language: "en-US", cms });
  const { document } = dom.window;
  expect("CMS 히어로 설명(사전에 없음)은 원문 유지", text(document.querySelector("#top p")), "관리자가 저장한 소개 문장입니다.");
  expect("CMS 문의 CTA는 잘못된 PDF 다운로드 문구를 쓰지 않음", text(document.querySelector('#top a[href="#contact"]')), "Discuss a project");
  expect("CMS 히어로 메모 번역", text(document.querySelector("#top a[href^='mailto']")).includes("Press"), true);
  expect("CMS 상품 금액 규칙 변환", text(document.querySelector("#pricing article span.text-\\[38px\\]")), "from ₩390,000");
  expect("CMS 상품 길이 규칙 변환", priceDuration(document), "20s · 6 cuts");
  expect("CMS FAQ(사전 등록분) 번역", text(document.querySelector("#faq button[aria-expanded] span.flex-1")), "What kind of company is CUBEBERRY?");
  expect("CMS FAQ(사전에 없음)는 원문 유지", text(document.querySelectorAll("#faq button[aria-expanded] span.flex-1")[1]), "새로 추가한 질문입니다.");
  expect("CMS 상품명(사전에 없음)은 원문 유지", text(document.querySelector("#pricing article h3")), "관리형 숏폼");
  expect("한국어 원문이 화면에서 사라지지 않음", text(document.querySelectorAll("#faq button[aria-expanded]")[1]).includes("아직 사전에 없는 답변.") || text(document.querySelector("#faq")).includes("새로 추가한 질문"), true);
  dom.window.close();
}

console.log("\n[i18n] F. 운영 CMS 기본값(server/seed.json)을 그대로 받아도 영어 화면");
{
  const seed = JSON.parse(readFileSync(path.join(ROOT, "server", "seed.json"), "utf8"));
  const dom = await renderLanding({ language: "en-US", cms: seed });
  const { document } = dom.window;
  expect("시드 FAQ 질문 번역", text(document.querySelector("#faq button[aria-expanded] span.flex-1")), "Can you deliver a polished video without live-action shooting?");
  expect("시드 상품 이름 번역", text(document.querySelector("#pricing article h3")), "Short-form AI ad");
  expect("시드 팀 소개 번역", text(document.querySelector("#team article h3")), "Lee Jin-seo");
  expect(
    "시드 작품 제목 번역",
    [...document.querySelectorAll("#works article h3")].map(text).find((title) => title.startsWith("Hometown of Legends")),
    "Hometown of Legends: Gumiho — KBS1 Broadcast & REBOOT",
  );
  expect("시드 팀 이력도 번역", text(document.querySelector("#team li")).includes("KBS"), true);
  expect("시드 전체에서 남은 한국어 없음", leftoverKorean(document), []);
  dom.window.close();
}

console.log(`\n결과: ${checks - failures}/${checks} 통과`);
if (failures) process.exitCode = 1;
