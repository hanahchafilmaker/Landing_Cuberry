// 글마다 자기 주소가 있는 쪽 점검 — 검색 로봇이 길을 잃을 곳이 없는지 본다.
//
// scripts/build-pages.mjs 가 만든 쪽을 모두 열어 제목·설명·정본 주소·언어 짝·구조화 데이터·링크·
// 색인 목록을 서로 대조한다. 글을 더하거나 고친 뒤 `npm run build` → `npm run test:pages` 로 확인한다.
//
// 실행: npm run test:pages  (npm test 에 포함)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://www.cuberry.kr";
const FOLDERS = ["en", "works", "news", "press", "company", "faq", "privacy", "terms"];
/** 쓰지 않기로 한 표기와, 데이터가 잘못 들어갔을 때 나오는 글자 */
const FORBIDDEN = /CUBEBERRY Inc|인사이트|Xconda 워크|비치오네|지메틱|셀렉스|Bicione|>undefined<|\bundefined\b(?=[^<]*<\/(?:h1|p|dd|b|strong|time))|\[object Object/;

const problems = [];
const say = (where, what) => problems.push(`${where}: ${what}`);
const read = (file) => readFileSync(path.join(ROOT, file), "utf8");
const first = (text, pattern) => text.match(pattern)?.[1];

const pages = new Map([["/", read("index.html")]]);
for (const folder of FOLDERS) {
  for (const file of readdirSync(path.join(ROOT, folder), { recursive: true })) {
    if (file.endsWith("index.html")) pages.set(`/${folder}/${file.slice(0, -"index.html".length)}`.replaceAll("\\", "/"), read(path.join(folder, file)));
  }
}
const sitemap = read("sitemap.xml");
const exists = (url) => {
  const pathname = decodeURIComponent(url.split(/[#?]/)[0]);
  if (pages.has(pathname)) return true;
  const file = path.join(ROOT, pathname);
  return !pathname.endsWith("/") && existsSync(file) && statSync(file).isFile();
};

const titles = new Map();
const descriptions = new Map();
const linked = new Set();
for (const [url, html] of pages) {
  const isHome = url === "/" || url === "/en/";
  const english = url.startsWith("/en/");
  const noindex = /name="robots"\s+content="noindex/.test(html);
  // 번들 코드 속 문자열을 링크로 오해하지 않도록 태그만 남긴다.
  const markup = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");

  const title = first(html, /<title>([^<]*)<\/title>/);
  if (!title) say(url, "제목이 없음");
  else if (titles.has(title)) say(url, `제목이 ${titles.get(title)} 와 같음`);
  else titles.set(title, url);
  const description = first(html, /name="description"\s+content="([^"]*)"/);
  if (!description || description.length < (english ? 50 : 25)) say(url, `설명이 없거나 짧음: ${description}`);
  else if (descriptions.has(description)) say(url, `설명이 ${descriptions.get(description)} 와 같음`);
  else descriptions.set(description, url);

  if ((markup.match(/<h1[ >]/g) || []).length !== 1) say(url, "큰 제목(h1)이 1개가 아님");
  if (first(html, /<html lang="(\w+)"/) !== (english ? "en" : "ko")) say(url, "언어 표시(html lang)가 다름");
  if (first(html, /rel="canonical" href="([^"]+)"/) !== ORIGIN + url) say(url, "정본 주소(canonical)가 자기 주소가 아님");

  const korean = english ? url.slice(3) : url;
  for (const [lang, route] of [["ko", korean], ["en", `/en${korean}`]]) {
    if (!html.includes(`hreflang="${lang}" href="${ORIGIN}${route}"`)) say(url, `hreflang ${lang} 가 없음`);
    if (!pages.has(route)) say(url, `짝이 되는 쪽이 없음: ${route}`);
  }
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (!blocks.length) say(url, "구조화 데이터가 없음");
  for (const [, body] of blocks) {
    try { JSON.parse(body); } catch { say(url, "구조화 데이터를 읽을 수 없음"); }
  }
  const share = first(html, /property="og:image" content="([^"]+)"/);
  if (!share || !exists(share.replace(ORIGIN, ""))) say(url, `공유 그림이 없음: ${share}`);

  for (const [, tag, target] of markup.matchAll(/<(\w+)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/|$)/i.test(target)) continue;
    const resolved = new URL(target, ORIGIN + url).pathname;
    if (!exists(resolved)) say(url, `끊어진 링크: ${target}`);
    if (tag === "a" && resolved !== url) linked.add(resolved);
  }
  for (const [tag] of markup.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(tag)) say(url, `그림 설명(alt)이 없음: ${tag.slice(0, 80)}`);

  const text = markup.slice(markup.indexOf("<body")).replace(/<svg\b[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  if (text.length < 350) say(url, `글이 너무 짧음(${text.length}자)`);
  if (english) {
    const left = text.replace(/큐브베리|주식회사/g, "").match(/\S*[가-힣]+\S*/);
    if (left) say(url, `영어 쪽에 한글이 남음: ${left[0]}`);
  }
  const bad = markup.match(FORBIDDEN);
  if (bad) say(url, `쓰지 않는 표기: ${bad[0]}`);
  // 첫 화면은 앱 코드가 함께 들어 있어 따로 본다.
  if (Buffer.byteLength(html) > (isHome ? 1_000_000 : 200_000)) say(url, "HTML 이 너무 큼");
  if (sitemap.includes(`<loc>${ORIGIN}${url}</loc>`) === noindex) say(url, noindex ? "색인에서 뺀 쪽이 색인 목록에 있음" : "색인 목록에 없음");
}
for (const url of pages.keys()) if (!linked.has(url)) say(url, "이 쪽으로 들어오는 링크가 없음");
for (const [, url] of sitemap.matchAll(/<loc>https:\/\/www\.cuberry\.kr([^<]*)<\/loc>/g)) if (!pages.has(url)) say("sitemap.xml", `없는 주소: ${url}`);
for (const [, url] of read("llms.txt").matchAll(/\(https:\/\/www\.cuberry\.kr(\/[^)]*)\)/g)) if (!pages.has(url)) say("llms.txt", `없는 주소: ${url}`);
for (const [, url] of read("feed.xml").matchAll(/<link>https:\/\/www\.cuberry\.kr(\/[^<]*)<\/link>/g)) if (!pages.has(url)) say("feed.xml", `없는 주소: ${url}`);

console.log(`[pages] 쪽 ${pages.size}개 · 색인 목록 ${sitemap.match(/<loc>/g).length}개 · 문제 ${problems.length}건`);
if (problems.length) {
  console.error(problems.slice(0, 60).map((line) => `  ✗ ${line}`).join("\n"));
  process.exit(1);
}
