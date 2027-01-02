// ─────────────────────────────────────────────────────────────
// 소식(뉴스룸) 목록 — 글 데이터는 landing/pages/*.json 한 곳에서 관리한다.
//   posts.json  큐브베리 공지·자체 소식  → 우리 글 쪽(news/{slug}/)으로 연결
//   press.json  언론 기사               → 우리 소개 쪽(press/{slug}/)으로 연결(거기서 원문으로)
//   hub.json    XCONDA 공지·블로그      → 허브 원문으로 바로 연결(본문을 복사하지 않는다)
// 같은 파일로 scripts/build-pages.mjs 가 글마다의 쪽 · 색인 목록 · RSS 를 만든다.
// 제목·요약은 [한국어, 영어] 순서라 번역 사전(messages.ts)을 거치지 않는다.
// ─────────────────────────────────────────────────────────────
import posts from "../../pages/posts.json";
import press from "../../pages/press.json";
import hub from "../../pages/hub.json";

export type NewsKind = "notice" | "xnotice" | "press" | "blog";
/** [한국어, 영어] */
type Pair = string[];

export interface NewsItem {
  /** 이 글이 들어가는 탭. 첫 번째가 대표 분류다. */
  kinds: NewsKind[];
  /** yyyy-mm-dd */
  date: string;
  /** 언론사 이름이나 허브 분류 */
  tag?: Pair;
  title: Pair;
  summary: Pair;
  href: string;
  external: boolean;
}

// 주소를 상대경로로 적으면 `/` 에서는 국문 글, `/en/` 에서는 영문 글이 열린다.
const items: NewsItem[] = [
  ...posts.map((post) => ({
    kinds: post.tabs as NewsKind[],
    date: post.date,
    title: post.title,
    summary: post.desc,
    href: `news/${post.slug}/`,
    external: false,
  })),
  ...press.map((article) => ({
    kinds: ["press"] as NewsKind[],
    date: article.date,
    tag: article.outlet,
    title: article.title,
    summary: article.summary,
    href: `press/${article.slug}/`,
    external: false,
  })),
  ...hub.map((item) => ({
    kinds: [item.kind === "blog" ? "blog" : "xnotice"] as NewsKind[],
    date: item.date,
    tag: item.category,
    title: item.title,
    summary: item.summary,
    href: item.url,
    external: true,
  })),
];

/** 항상 최신 날짜순(2027-01-02 대표님 지시). 같은 날짜는 파일에 적힌 순서를 따른다. */
export const newsItems: NewsItem[] = items.sort((a, b) => b.date.localeCompare(a.date));
