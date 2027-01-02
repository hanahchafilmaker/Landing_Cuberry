// 글·작품마다 자기 주소가 있는 쪽과 검색용 파일을 저장소 루트에 만든다.
//
//   실행: npm run build:landing  (vite 빌드 다음에 이어서 돈다)
//   넣는 것: landing/pages/*.json (글 데이터) · landing/src/data (FAQ·법적 고지) · 방금 빌드한 index.html
//   나오는 것: index.html(글이 채워진 첫 화면) · en/ · works/ · news/ · press/ · company/ · faq/ · privacy/ · terms/
//             sitemap.xml · feed.xml · robots.txt · llms.txt
//
// 나온 파일은 직접 고치지 않는다. 다음 빌드에서 덮인다. 글을 더하는 법: docs/pages-guide.md
// 날짜를 현재 시각으로 넣지 않는다. 같은 소스는 언제 빌드해도 같은 파일이 나와야 CI 가 비교할 수 있다.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { faqs } from "../landing/src/data/content.ts";
import { privacyPolicy, termsOfService } from "../landing/src/data/legal.ts";
import { meta } from "../landing/src/i18n/messages.ts";
import { translate } from "../landing/src/i18n/translate.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://www.cuberry.kr";
const read = (file) => readFileSync(path.join(ROOT, file), "utf8");
const data = (name) => JSON.parse(read(`landing/pages/${name}.json`));

const WORKS = data("works");
const POSTS = data("posts");
const PRESS = data("press");
const HUB = data("hub");
const COMPANY = data("company");
const UPDATED = COMPANY.updated;

// ── 글 데이터 점검: 오타가 있으면 쪽을 만들기 전에 멈춘다 ─────────────
const byslug = (list, slug, where) => {
  const found = list.find((item) => item.slug === slug);
  if (!found) throw new Error(`${where}: "${slug}" 라는 글이 없습니다.`);
  return found;
};
for (const [name, list] of [["works", WORKS], ["posts", POSTS], ["press", PRESS]]) {
  const seen = new Set();
  for (const item of list) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) throw new Error(`${name}.json: 주소 이름은 영어 소문자, 숫자, 빼기(-)만 씁니다: ${item.slug}`);
    if (seen.has(item.slug)) throw new Error(`${name}.json: 주소 이름이 겹칩니다: ${item.slug}`);
    seen.add(item.slug);
  }
}
for (const item of [...POSTS, ...PRESS, ...HUB]) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date)) throw new Error(`날짜는 2027-01-02 처럼 적습니다: ${item.date} (${item.title[0]})`);
}

const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonld = (value) => JSON.stringify(value).replace(/</g, "\\u003c");
const cut = (value, max) => (value.length <= max ? value : `${value.slice(0, max - 1).replace(/\s+\S*$/, "")}…`);
const bare = (title) => title.replace(/[〈〉]/g, "");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (iso, l) => {
  const [y, m, d] = iso.split("-");
  return l ? `${Number(d)} ${MONTHS[m - 1]} ${y}` : `${y}.${m}.${d}`;
};
/** 언어별 주소. l = 0 한국어, 1 영어 */
const at = (l, route) => (l ? `/en${route}` : route);
const imageUrl = (image) => `/assets/img/${image.src}`;

const write = (file, body) => {
  const target = path.join(ROOT, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, body);
};
// 통째로 이 스크립트가 만드는 폴더만 비우고 다시 쓴다. 지운 글의 쪽이 남지 않게 한다.
for (const dir of ["en", "works", "news", "press", "company", "faq", "privacy", "terms"]) rmSync(path.join(ROOT, dir), { recursive: true, force: true });

const ORG = { "@type": "Organization", "@id": `${ORIGIN}/#organization`, name: "CUBEBERRY", url: `${ORIGIN}/` };
/** 사이트맵에 넣을 목록 */
const pages = [];
const ICONS = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><symbol id="go" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol><symbol id="next" viewBox="0 0 24 24"><path d="M3 12h18m-7-7 7 7-7 7"/></symbol></svg>`;
const use = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

/** 쪽 하나를 쓴다. title·desc·body 는 이미 그 언어로 넘어온다. */
function page({ route, l, title, desc, body, graph = [], og, index = true, modified = UPDATED, crumbs = [], type = "website", published, images = [] }) {
  const t = (ko, en) => (l ? en : ko);
  const url = ORIGIN + at(l, route);
  const full = `${title}${t(" | 큐브베리 CUBEBERRY", " | CUBEBERRY")}`;
  const summary = cut(desc, t(110, 170));
  const share = ORIGIN + (og || t("/assets/og/cover.jpg", "/assets/og/cover-en.jpg"));
  const trail = [[t("홈", "Home"), "/"], ...crumbs, [title, route]];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [ORG, ...graph, {
      "@type": "BreadcrumbList",
      itemListElement: trail.map(([name, to], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + at(l, to) })),
    }],
  };
  const nav = [[t("회사", "About"), "/company/"], [t("작품", "Work"), "/works/"], [t("소식", "News"), "/news/"], ["FAQ", "/faq/"]];
  const active = (to) => route.startsWith(to) || (to === "/news/" && route.startsWith("/press/"));
  const links = (list) => list.map(([name, to]) => `<a href="${at(l, to)}">${name}</a>`).join("");

  write(`${at(l, route).slice(1)}index.html`, `<!doctype html>
<html lang="${t("ko", "en")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(summary)}">
<meta name="robots" content="${index ? "index, follow, max-image-preview:large, max-snippet:-1" : "noindex, follow"}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ko" href="${ORIGIN}${route}">
<link rel="alternate" hreflang="en" href="${ORIGIN}/en${route}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${route}">
<link rel="alternate" type="application/rss+xml" title="CUBEBERRY" href="/feed.xml">
<meta name="theme-color" content="#0b0c0e">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="CUBEBERRY · 큐브베리">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(summary)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t("ko_KR", "en_US")}">
${published ? `<meta property="article:published_time" content="${published}">\n` : ""}<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/images/logo-180.png">
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${jsonld(ld)}</script>
</head>
<body class="sub">
<a class="skip" href="#main">${t("본문으로 바로가기", "Skip to content")}</a>
${ICONS}
<header><div class="wrap flex split"><a href="${at(l, "/")}" class="logo cb" aria-label="CUBEBERRY"><img alt="" width="144" height="146" src="/assets/img/logo-mark.webp"><img alt="CUBEBERRY" width="324" height="143" src="/assets/img/logo-word.webp"></a>
<nav class="subnav" aria-label="${t("주요 메뉴", "Navigation")}">${nav.map(([name, to]) => `<a href="${at(l, to)}"${active(to) ? ' class="active"' : ""}>${name}</a>`).join("")}</nav>
<div class="flex tools"><div class="lang flex"><a href="${route}" hreflang="ko" lang="ko"${l ? "" : ' aria-current="true"'}>KO</a><i></i><a href="/en${route}" hreflang="en" lang="en"${l ? ' aria-current="true"' : ""}>EN</a></div><a class="btn gold" href="${at(l, "/")}#contact">${t("제작 문의", "Contact")}</a></div></div></header>
<main id="main"><div class="wrap doc">
<div class="crumbs" role="navigation" aria-label="${t("현재 위치", "Breadcrumb")}">${trail.slice(0, -1).map(([name, to]) => `<a href="${at(l, to)}">${esc(name)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${esc(cut(title, 42))}</span></div>
${body}
</div></main>
<footer><div class="wrap"><div class="flex f-links">${links([...nav, [t("개인정보처리방침", "Privacy Policy"), "/privacy/"], [t("이용약관", "Terms of Service"), "/terms/"]])}<a href="https://www.xconda.ai/">XCONDA ↗</a><a href="https://hub.xconda.ai/">XCONDA Hub ↗</a></div>
<p>${t("주식회사 큐브베리　대표 이진서　사업자등록번호 480-88-03079", "CUBEBERRY Co., Ltd.　CEO Jinseo Lee　Business registration 480-88-03079")}</p>
<p>${t("광주 본사　전남광주통합특별시 동구 금남로 193-12, 301호(금남로4가, 광주AI창업캠프2호) 61472", "Gwangju HQ　Suite 301, 193-12 Geumnam-ro, Dong-gu, Jeonnam-Gwangju, 61472, Republic of Korea")}</p>
<p>© ${UPDATED.slice(0, 4)} CUBEBERRY Co., Ltd. · <a href="mailto:ceo@cubeberry.ai">ceo@cubeberry.ai</a></p></div></footer>
<script>document.querySelectorAll(".lang a").forEach(function(a){a.addEventListener("click",function(){try{localStorage.setItem("cuberry:lang",a.lang)}catch(e){}})})</script>
</body>
</html>
`);
  pages.push({ route, l, url, index, modified, images });
}

// ── 목록 한 줄과 카드 ───────────────────────────────────────────
const row = (l, { href, label, title, summary, date, external }) =>
  `<a class="nrow" href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}><small>${esc(label)}</small><b>${esc(title)}${summary ? `<span class="nsum">${esc(summary)}</span>` : ""}</b>${date ? `<time datetime="${date}">${day(date, l)}</time>` : ""}${use(external ? "go" : "next")}</a>`;
const pressRow = (l, a) => row(l, { href: at(l, `/press/${a.slug}/`), label: `${l ? "Press" : "언론·홍보"} · ${a.outlet[l]}`, title: a.title[l], summary: a.summary[l], date: a.date });
const postRow = (l, a) => row(l, { href: at(l, `/news/${a.slug}/`), label: l ? "CUBEBERRY Notice" : "큐브베리 공지", title: a.title[l], summary: a.desc[l], date: a.date });
const hubRow = (l, a) => row(l, { href: a.url, label: a.kind === "blog" ? (l ? "Blog · XCONDA Hub" : "블로그 · XCONDA 허브") : (l ? "XCONDA Notice" : "XCONDA 공지"), title: a.title[l], summary: a.summary[l], date: a.date, external: true });
const workRow = (l, w) => row(l, { href: at(l, `/works/${w.slug}/`), label: `${w.type[l]} · ${w.year}`, title: w.title[l], summary: w.role[l] });
const workCard = (l, w) => `<article class="project"><a class="card" href="${at(l, `/works/${w.slug}/`)}"><span class="art"><img loading="lazy" width="${w.card.w}" height="${w.card.h}" alt="${esc(w.title[l] + (l ? " still" : " 스틸"))}" src="${imageUrl(w.card)}"></span><span class="meta">${esc(w.type[l])} · ${w.year}</span><strong>${esc(w.title[l])}</strong></a></article>`;
const related = (heading, rows) => (rows.length ? `<section class="rel"><h2>${heading}</h2>${rows.join("")}</section>` : "");
const works = (slugs, where) => slugs.map((slug) => byslug(WORKS, slug, where));

const newest = (a, b) => b.date.localeCompare(a.date);
const firstParty = (outlet) => outlet.replace(/ (보도자료|release)$/, "");

for (const l of [0, 1]) {
  const t = (ko, en) => (l ? en : ko);
  const home = at(l, "/");

  // ── 작품 ──
  for (const w of WORKS) {
    const route = `/works/${w.slug}/`;
    const name = bare(w.title[l]);
    const images = w.images || [];
    page({
      route, l,
      title: `${name} — ${w.type[l]}`,
      desc: `${name}(${w.year}): ${w.desc[l]}`,
      crumbs: [[t("작품", "Work"), "/works/"]],
      og: `/assets/og/${w.slug}.jpg`,
      images: images.map(imageUrl),
      graph: [{
        "@type": "CreativeWork", "@id": `${ORIGIN}${route}#work`, name, alternateName: bare(w.title[1 - l]),
        description: w.desc[l], genre: w.type[l], dateCreated: w.year, url: ORIGIN + at(l, route), contributor: { "@id": ORG["@id"] },
        ...(images.length ? { image: images.map((image) => ORIGIN + imageUrl(image)) } : {}),
      }],
      body: `<article><p class="meta">${esc(w.type[l])} · ${w.year}</p><h1>${esc(w.title[l])}</h1><p class="lead">${esc(w.desc[l])}</p>
<dl class="facts"><div><dt>${t("큐브베리 담당", "Our role")}</dt><dd>${esc(w.role[l])}</dd></div><div><dt>${t("제작·공개", "Credits")}</dt><dd>${esc(w.credit[l])}</dd></div><div><dt>${t("연도", "Year")}</dt><dd>${w.year}</dd></div></dl>
${images.map((image, i) => `<figure class="shot"><img${i ? ' loading="lazy"' : ""} width="${image.w}" height="${image.h}" src="${imageUrl(image)}" alt="${esc(t(`${name} 스틸 ${i + 1}`, `${name}, still ${i + 1}`))}"></figure>`).join("\n")}
<div class="flex actions">${w.trailer ? `<a class="btn" href="${w.trailer.url}" target="_blank" rel="noopener noreferrer">${t("예고편 보기 (YouTube)", "Watch the trailer (YouTube)")} ${w.trailer.length}</a>` : ""}<a class="btn gold" href="${home}#contact">${t("이 작품처럼 제작 문의", "Discuss a similar film")}</a></div></article>
${related(t("관련 소식", "Related news"), [
  ...w.news.map((slug) => postRow(l, byslug(POSTS, slug, `works.json ${w.slug}`))),
  ...w.press.map((slug) => pressRow(l, byslug(PRESS, slug, `works.json ${w.slug}`))),
  ...(w.hub ? [row(l, { href: w.hub.url, label: t("XCONDA 허브", "XCONDA Hub"), title: w.hub.title[l], external: true })] : []),
])}`,
    });
  }
  page({
    route: "/works/", l, title: t("작품", "Work"),
    desc: t(`큐브베리가 만든 AI 웹드라마, KBS 방송 참여작, 교육과 공공 협력 사례 ${WORKS.length}편을 모았습니다.`, `${WORKS.length} projects by CUBEBERRY: AI web dramas, KBS productions, training and public programmes.`),
    graph: [{ "@type": "CollectionPage", name: t("큐브베리 작품", "CUBEBERRY work"), url: ORIGIN + at(l, "/works/"), mainEntity: { "@type": "ItemList", itemListElement: WORKS.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.title[l], url: ORIGIN + at(l, `/works/${w.slug}/`) })) } }],
    body: `<h1>${t("작품", "Work")}</h1><p class="lead">${t("AI 웹드라마, KBS 방송 참여작, 교육과 공공 협력 사례입니다.", "AI web dramas, KBS productions, training and public programmes.")}</p><div class="grid">${WORKS.filter((w) => w.card).map((w) => workCard(l, w)).join("")}</div><div class="rel">${WORKS.filter((w) => !w.card).map((w) => workRow(l, w)).join("")}</div>`,
  });

  // ── 큐브베리 글 ──
  for (const a of POSTS) {
    const route = `/news/${a.slug}/`;
    page({
      route, l, title: a.title[l], desc: a.desc[l], crumbs: [[t("소식", "News"), "/news/"]], type: "article", published: a.date, modified: a.modified,
      images: a.image ? [imageUrl(a.image)] : [],
      graph: [{
        "@type": "NewsArticle", "@id": `${ORIGIN}${at(l, route)}#article`, headline: a.title[l], description: a.desc[l],
        datePublished: a.date, dateModified: a.modified, inLanguage: t("ko", "en"), mainEntityOfPage: ORIGIN + at(l, route),
        author: { "@id": ORG["@id"] }, publisher: { "@id": ORG["@id"] }, image: [ORIGIN + (a.image ? imageUrl(a.image) : "/assets/og/cover.jpg")],
      }],
      body: `<article><p class="meta">${t("큐브베리 공지", "CUBEBERRY Notice")} · ${a.kind[l]} · <time datetime="${a.date}">${day(a.date, l)}</time></p><h1>${esc(a.title[l])}</h1>${a.image ? `<figure class="shot"><img width="${a.image.w}" height="${a.image.h}" src="${imageUrl(a.image)}" alt="${esc(a.title[l])}"></figure>` : ""}<div class="prose">${a.body.map((p) => `<p>${esc(p[l])}</p>`).join("")}</div></article>
${related(t("관련 작품", "Related work"), works(a.works, `posts.json ${a.slug}`).map((w) => workRow(l, w)))}${related(t("관련 보도", "Coverage"), PRESS.filter((x) => x.post === a.slug).map((x) => pressRow(l, x)))}`,
    });
  }

  // ── 언론 기사 소개 ── 같은 사건을 다룬 기사(index:false)는 주소만 두고 색인에서 뺀다
  for (const a of PRESS) {
    const route = `/press/${a.slug}/`;
    const outlet = a.outlet[l];
    const story = a.sameStory || a.slug;
    const same = PRESS.filter((x) => x !== a && (x.sameStory || x.slug) === story);
    page({
      route, l, title: `${a.title[l]} — ${outlet}`, crumbs: [[t("소식", "News"), "/news/"]], index: a.index,
      desc: `${a.summary[l]} ${a.more ? a.more[l] : t(`${outlet}의 ${day(a.date, 0)} 보도를 소개합니다.`, `A summary of the ${outlet} story published on ${day(a.date, 1)}.`)}`,
      graph: [{
        "@type": "WebPage", "@id": ORIGIN + at(l, route), name: a.title[l], about: { "@id": ORG["@id"] }, publisher: { "@id": ORG["@id"] },
        citation: { "@type": "NewsArticle", headline: a.title[0], url: a.url, datePublished: a.date, publisher: { "@type": "Organization", name: firstParty(outlet) } },
      }],
      body: `<article><p class="meta">${t("언론·홍보", "Press")} · ${esc(outlet)} · <time datetime="${a.date}">${day(a.date, l)}</time></p><h1>${esc(a.title[l])}</h1><p class="lead">${esc(a.summary[l])}</p>${a.more ? `<div class="prose"><p>${esc(a.more[l])}</p></div>` : ""}
<div class="flex actions"><a class="btn gold" href="${a.url}" target="_blank" rel="noopener">${esc(firstParty(outlet))} ${t("원문 보기", "— read the original")} ${use("go")}</a></div><p class="note">${t("큐브베리가 정리한 소개글입니다. 기사의 저작권은 해당 언론사에 있습니다.", "Summary by CUBEBERRY. The article belongs to its publisher.")}</p></article>
${related(t("같은 소식을 다룬 보도", "More coverage of this story"), same.map((x) => pressRow(l, x)))}${related(t("관련 글과 작품", "Related"), [...(a.post ? [postRow(l, byslug(POSTS, a.post, `press.json ${a.slug}`))] : []), ...works(a.works, `press.json ${a.slug}`).map((w) => workRow(l, w))])}`,
    });
  }

  // ── 소식 목록 ──
  const all = [...POSTS.map((a) => ({ date: a.date, html: postRow(l, a) })), ...PRESS.map((a) => ({ date: a.date, html: pressRow(l, a) })), ...HUB.map((a) => ({ date: a.date, html: hubRow(l, a) }))].sort(newest);
  page({
    route: "/news/", l, title: t("소식", "News"),
    desc: t("큐브베리 공지, 언론 보도, 엑스콘다 공지와 블로그 글을 최신순으로 모았습니다.", "CUBEBERRY notices, press coverage, and XCONDA notices and blog posts, newest first."),
    graph: [{ "@type": "CollectionPage", name: t("큐브베리 소식", "CUBEBERRY news"), url: ORIGIN + at(l, "/news/") }],
    body: `<h1>${t("큐브베리 소식", "News")}</h1><p class="lead">${t("공지, 언론 보도, 엑스콘다 글을 최신순으로 모았습니다.", "Notices, press coverage and XCONDA posts, newest first.")}</p><div>${all.map((x) => x.html).join("\n")}</div>`,
  });

  // ── 회사 · FAQ · 법적 고지 ──
  const intro = COMPANY.faq[0].a[l];
  const broadcast = ["hometown-legends-gumiho", "korean-war-mobile-trauma-center", "sacred-relics"];
  const webDrama = ["iel-in-wonderland", "cold-sight", "division-0", "mokguryeong-police-post"];
  page({
    route: "/company/", l, title: t("회사 소개", "About CUBEBERRY"), desc: intro,
    graph: [
      { "@type": "AboutPage", name: t("큐브베리 회사 소개", "About CUBEBERRY"), url: ORIGIN + at(l, "/company/"), mainEntity: { "@id": ORG["@id"] } },
      { "@type": "Person", "@id": `${ORIGIN}/#jinseo-lee`, name: t("이진서", "Jinseo Lee"), alternateName: t("Jinseo Lee", "이진서"), jobTitle: t("대표", "CEO"), worksFor: { "@id": ORG["@id"] } },
      { "@type": "SoftwareApplication", "@id": "https://www.xconda.ai/#app", name: "XCONDA", alternateName: "엑스콘다", url: "https://www.xconda.ai/", applicationCategory: "MultimediaApplication", operatingSystem: "Web", creator: { "@id": ORG["@id"] } },
    ],
    body: `<h1>${t("큐브베리는 AI 드라마를 만드는 영상 제작사입니다", "CUBEBERRY makes AI dramas and broadcast films")}</h1><p class="lead">${esc(intro)}</p><h2>${t("회사 정보", "Company facts")}</h2><dl class="facts">${COMPANY.facts.map((fact) => `<div><dt>${esc(fact.label[l])}</dt><dd>${esc(fact.value[l])}</dd></div>`).join("")}</dl>
${related(t("방송 참여작", "Broadcast work"), works(broadcast, "company").map((w) => workRow(l, w)))}${related(t("AI 웹드라마", "AI web dramas"), works(webDrama, "company").map((w) => workRow(l, w)))}${related(t("최근 소식", "Recent news"), [...POSTS].sort(newest).slice(0, 3).map((a) => postRow(l, a)))}`,
  });
  // 회사 질문은 company.json, 제작 질문은 첫 화면과 같은 content.ts 에서 읽는다
  const lang = t("ko", "en");
  const questions = [...COMPANY.faq.map(({ q, a }) => [q[l], a[l]]), ...faqs.map(({ q, a }) => [translate(q, lang), translate(a, lang)])];
  page({
    route: "/faq/", l, title: t("자주 묻는 질문", "Frequently asked questions"),
    desc: t("큐브베리와 엑스콘다의 관계, 참여 작품, 제작 과정, 수정 횟수와 상업적 이용 범위를 답합니다.", "Answers about CUBEBERRY and XCONDA, past work, the production process, revisions and commercial use."),
    graph: [{ "@type": "FAQPage", mainEntity: questions.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) }],
    body: `<h1>${t("자주 묻는 질문", "Frequently asked questions")}</h1><div class="prose">${questions.map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join("")}</div>`,
  });
  for (const [slug, doc] of [["privacy", privacyPolicy], ["terms", termsOfService]]) {
    const title = translate(doc.title, lang);
    const date = translate(doc.meta, lang);
    page({
      route: `/${slug}/`, l, title,
      desc: t(`큐브베리 홈페이지(cuberry.kr)의 ${title}입니다. ${date}.`, `${title} for the CUBEBERRY website, cuberry.kr. ${date}.`),
      body: `<h1>${esc(title)}</h1><p class="note">${esc(date)}</p><div class="prose">${doc.sections.map((s) => `<h2>${esc(translate(s.heading, lang))}</h2>${s.paragraphs.map((p) => `<p>${esc(translate(p, lang))}</p>`).join("")}`).join("")}</div>`,
    });
  }
}

// ── 첫 화면: React 화면을 글로 그려 넣는다 ─────────────────────────
const vite = await createServer({
  configFile: false, root: path.join(ROOT, "landing"), logLevel: "error", appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true },
  resolve: { alias: { "@": path.join(ROOT, "landing/src") } },
});
const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
const MOUNT = '<div id="root"></div>';
// 루트 index.html 은 지난 빌드의 결과일 수 있으므로 방금 나온 번들(landing/dist)에서 시작한다.
const shell = readFileSync(path.join(ROOT, "landing/dist/index.html"), "utf8").replace(/^[\t ]+$/gm, "");
if (shell.split(MOUNT).length !== 2) throw new Error("landing/dist/index.html 에서 화면이 들어갈 자리를 찾지 못했습니다.");
const fill = (html, lang) => html.replace(MOUNT, () => `<div id="root">${render(lang)}</div>`);
const feedLink = '<link rel="alternate" type="application/rss+xml" title="CUBEBERRY" href="https://www.cuberry.kr/feed.xml" />\n  </head>';

/** 국문 머리말(<head>)을 영문판으로 바꾼다. 하나라도 못 찾으면 멈춘다(조용히 국문이 남지 않게). */
function englishHead(head) {
  const swap = (pattern, next) => {
    const after = head.replace(pattern, next);
    if (after === head) throw new Error(`영문 머리말을 만들지 못했습니다: ${pattern}`);
    head = after;
  };
  swap('<html lang="ko"', '<html lang="en"');
  swap(/ *<!-- lang-route:start[\s\S]*?lang-route:end -->\n/, "");
  swap(/<title>[^<]*<\/title>/, () => `<title>${esc(meta.en.title)}</title>`);
  for (const [attr, key] of [["name", "description"], ["property", "og:description"], ["name", "twitter:description"]]) {
    swap(new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*`), (_, open) => open + esc(meta.en.description));
  }
  for (const [attr, key] of [["property", "og:title"], ["name", "twitter:title"]]) {
    swap(new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*`), (_, open) => open + esc(meta.en.title));
  }
  swap('<link rel="canonical" href="https://www.cuberry.kr/"', '<link rel="canonical" href="https://www.cuberry.kr/en/"');
  swap('<meta property="og:url" content="https://www.cuberry.kr/"', '<meta property="og:url" content="https://www.cuberry.kr/en/"');
  swap('og:locale" content="ko_KR"', 'og:locale" content="en_US"');
  swap('og:locale:alternate" content="en_US"', 'og:locale:alternate" content="ko_KR"');
  swap(/(href|src)="(images\/|cms-bridge\.js)/g, '$1="../$2');
  // 구조화 데이터의 글도 사전으로 옮긴다. @id 는 두 언어가 같은 대상을 가리키도록 그대로 둔다.
  const english = (value) =>
    Array.isArray(value) ? value.map(english)
      : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, english(inner)]))
        : typeof value === "string" ? LD_ENGLISH[value] ?? translate(value, "en") : value;
  swap(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (_, open, body, close) => `${open}${jsonld(english(JSON.parse(body)))}${close}`);
  return head;
}
/** 화면에는 없고 구조화 데이터에만 나오는 국문 */
const address = COMPANY.facts.find((fact) => fact.label[1] === "Headquarters").value[1];
const LD_ENGLISH = {
  "전남광주통합특별시 동구 금남로 193-12, 301호(금남로4가, 광주AI창업캠프2호)": address.replace(/ 61472.*$/, ""),
  "광주": "Gwangju", "대한민국": "Republic of Korea", "ko-KR": "en",
  "방송 제작진이 만드는 AI 드라마와 브랜드 영상. 자체 개발 도구 XCONDA로 기획부터 납품까지 한 팀이 맡는 영상 제작사.": COMPANY.faq[0].a[1],
  "AI 영상 제작": "AI video production", "생성형 AI": "generative AI", "방송 콘텐츠": "broadcast content", "브랜드 필름": "brand films", "기업 홍보 영상": "corporate films",
  "AI 영상 제작 상품": "AI video production packages", "자주 묻는 질문": "Frequently asked questions", "큐브베리 사업장": "CUBEBERRY offices", "큐브베리 · CUBEBERRY": "CUBEBERRY",
};
const split = shell.indexOf("</head>");
const headHtml = shell.slice(0, split);
const bodyHtml = shell.slice(split);
write("index.html", fill(headHtml + bodyHtml, "ko").replace("  </head>", () => `    ${feedLink}`));
write("en/index.html", fill(englishHead(headHtml) + bodyHtml, "en").replace("  </head>", () => `    ${feedLink}`));
await vite.close();
for (const l of [0, 1]) pages.push({ route: "/", l, url: ORIGIN + at(l, "/"), index: true, modified: UPDATED, images: ["/images/og-cover.jpg", ...(l ? [] : ["/images/still-gumiho.jpg", "/images/sector-studio.jpg", "/images/sector-xconda.jpg"])] });

// ── 색인 목록(사이트맵) ──
const listed = pages.filter((p) => p.index).sort((a, b) => a.l - b.l || a.route.localeCompare(b.route));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<!-- scripts/build-pages.mjs 가 만든 파일입니다. 직접 고치지 마세요. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${listed.map((p) => `<url><loc>${p.url}</loc><lastmod>${p.modified}</lastmod>${p.images.map((src) => `<image:image><image:loc>${ORIGIN}${src}</image:loc></image:image>`).join("")}<xhtml:link rel="alternate" hreflang="ko" href="${ORIGIN}${p.route}"/><xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}/en${p.route}"/><xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${p.route}"/></url>`).join("\n")}
</urlset>
`);

// ── RSS (네이버 서치어드바이저 제출용) ──
const rfc = (date) => new Date(`${date}T00:00:00+09:00`).toUTCString();
const feed = [...POSTS.map((a) => ({ date: a.date, title: a.title[0], text: a.desc[0], url: `${ORIGIN}/news/${a.slug}/` })), ...PRESS.filter((a) => a.index).map((a) => ({ date: a.date, title: a.title[0], text: a.summary[0], url: `${ORIGIN}/press/${a.slug}/` }))].sort(newest);
write("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>큐브베리 소식</title><link>${ORIGIN}/news/</link><description>큐브베리 공지와 언론 보도</description><language>ko</language><atom:link href="${ORIGIN}/feed.xml" rel="self" type="application/rss+xml"/><lastBuildDate>${rfc(UPDATED)}</lastBuildDate>
${feed.map((x) => `<item><title>${esc(x.title)}</title><link>${x.url}</link><guid isPermaLink="true">${x.url}</guid><pubDate>${rfc(x.date)}</pubDate><description>${esc(x.text)}</description></item>`).join("\n")}
</channel></rss>
`);

// ── 로봇 안내 ──
// 저장소가 GitHub Pages 로 그대로 공개되므로 소스·문서 폴더는 계속 막는다.
// robots 규칙은 로봇마다 "자기 이름이 적힌 묶음" 하나만 따르므로, 이름을 적은 묶음에도 같은 금지 목록을 넣는다.
const CLOSED = ["/admin", "/admin-v2", "/api/", "/uploads/", "/portfolio_thumbs/", "/team_portraits/", "/landing/", "/admin-import/", "/design-incoming/", "/drive-incoming/", "/docs/", "/scripts/", "/server/", "/test/", "/README.md", "/portfolio_audit_report.md", "/package.json", "/package-lock.json", "/render.yaml", "/render.free.yaml"].map((p) => `Disallow: ${p}`).join("\n");
const agents = (names) => names.map((name) => `User-agent: ${name}`).join("\n");
write("robots.txt", `# 큐브베리 홈페이지 로봇 안내 (scripts/build-pages.mjs 가 만든 파일입니다. 직접 고치지 마세요)
# 검색 로봇: 글은 모두 허용, 관리자·소스·문서는 불허
User-agent: *
Allow: /
${CLOSED}

# AI 검색과 이용자 요청으로 읽는 로봇(ChatGPT, Claude, Perplexity): 검색 로봇과 같게 허용
${agents(["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"])}
Allow: /
${CLOSED}

# AI 모델 학습용 로봇: 불허 (XCONDA 허브와 같은 기준)
${agents(["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Amazonbot", "meta-externalagent"])}
Disallow: /

Sitemap: ${ORIGIN}/sitemap.xml
`);

// ── AI 가 읽는 회사 요약 ──
const link = (name, route, note) => `- [${name}](${ORIGIN}${route})${note ? `: ${note}` : ""}`;
write("llms.txt", `# 큐브베리 (CUBEBERRY)

> ${COMPANY.faq[0].a[0]}

기준일: ${UPDATED}

## 회사 정보

${COMPANY.facts.map((fact) => `- ${fact.label[0]}: ${fact.value[0]}`).join("\n")}

## 주요 쪽

${[link("첫 화면", "/"), link("회사 소개", "/company/"), link("자주 묻는 질문", "/faq/"), link("작품 목록", "/works/"), link("소식", "/news/"), link("English", "/en/")].join("\n")}

## 작품

${WORKS.map((w) => link(w.title[0], `/works/${w.slug}/`, `${w.type[0]}, ${w.year}, ${w.role[0]}`)).join("\n")}

## 큐브베리 공지

${[...POSTS].sort(newest).map((a) => link(a.title[0], `/news/${a.slug}/`, a.date)).join("\n")}

## 언론 보도

${PRESS.filter((a) => a.index).sort(newest).map((a) => link(a.title[0], `/press/${a.slug}/`, `${a.outlet[0]}, ${a.date}`)).join("\n")}

## 엑스콘다

- [XCONDA](https://www.xconda.ai/): 제품 사이트
- [XCONDA 허브](https://hub.xconda.ai/): 제품 공지, 사용법, 블로그의 원문
`);

console.log(`[cuberry] 쪽 ${pages.length}개 · 색인 목록 ${listed.length}개 · RSS ${feed.length}개`);
