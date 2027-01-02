import { useMemo, useState } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { newsItems, type NewsItem, type NewsKind } from "@/data/news";
import { useContent } from "@/cms/ContentContext";
import { useI18n } from "@/i18n/LanguageContext";

/**
 * 소식
 *   · 위 탭 4개(전체 · 공지 · 언론·홍보 · 블로그), '공지'를 고르면 아래에 작은 탭 3개가 열린다
 *   · 큐브베리 글과 언론 기사는 우리 쪽(news/… · press/…), XCONDA 글은 허브 원문으로 연결한다
 *   · 접힌 글도 DOM 에는 남겨 검색 로봇이 모든 글 주소를 찾게 한다
 *   · 미디어 키트는 ZIP 실파일이 없어 메일 요청으로 받는다(가짜 다운로드 금지)
 */

type Filter = "all" | "notice" | "press" | "blog";
type NoticeFilter = "all" | "notice" | "xnotice";

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "전체" },
  { id: "notice", label: "공지" },
  { id: "press", label: "언론·홍보" },
  { id: "blog", label: "블로그" },
];

const NOTICE_FILTERS: Array<{ id: NoticeFilter; label: string }> = [
  { id: "all", label: "전체" },
  { id: "notice", label: "큐브베리 공지" },
  { id: "xnotice", label: "XCONDA 공지" },
];

const KIND_LABEL: Record<NewsKind, string> = {
  notice: "큐브베리 공지",
  xnotice: "XCONDA 공지",
  press: "언론·홍보",
  blog: "블로그",
};

const HUB_LINKS: Partial<Record<Filter, { href: string; label: string }>> = {
  notice: { href: "https://hub.xconda.ai/notice/", label: "XCONDA 허브 공지 전체 보기" },
  blog: { href: "https://hub.xconda.ai/post/", label: "XCONDA 허브 블로그 전체 보기" },
};

/** 처음에 보이는 글 수 */
const PAGE_SIZE = 10;

function select(filter: Filter, notice: NoticeFilter): NewsItem[] {
  if (filter === "all") return newsItems;
  if (filter === "notice")
    return newsItems.filter((item) =>
      notice === "all"
        ? item.kinds.includes("notice") || item.kinds.includes("xnotice")
        : item.kinds.includes(notice),
    );
  return newsItems.filter((item) => item.kinds.includes(filter));
}

const KIT_ITEMS = [
  { title: "CI · 로고 패키지", format: "SVG · PNG" },
  { title: "대표 프로필 · 약력", format: "PHOTO · KO/EN BIO" },
  { title: "공식 스틸 · 행사 이미지", format: "HIGH-RES" },
];

export function Newsroom() {
  const { t, lang } = useI18n();
  const { settings } = useContent();
  const [filter, setFilter] = useState<Filter>("all");
  const [notice, setNotice] = useState<NoticeFilter>("all");
  const [expanded, setExpanded] = useState(false);

  const list = useMemo(() => select(filter, notice), [filter, notice]);
  const local = (pair: string[]) => pair[lang === "en" ? 1 : 0];
  const hubLink = HUB_LINKS[filter];
  const kitMail = `mailto:${settings.email}?subject=${encodeURIComponent(t("[CUBEBERRY] 미디어 키트 요청"))}`;

  return (
    <section id="news" className="section">
      <div className="shell">
        <SectionHeading label="NEWSROOM" title={t("큐브베리 소식")} />

        <div className="mt-10 flex flex-wrap gap-1.5 sm:gap-2" role="group" aria-label={t("소식 분류")}>
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-news-tab={item.id}
              aria-pressed={filter === item.id}
              onClick={() => { setFilter(item.id); setNotice("all"); setExpanded(false); }}
              className={cn(
                "min-h-11 cursor-pointer whitespace-nowrap rounded-full border px-3 text-[13px] transition-colors sm:px-4 sm:text-sm",
                filter === item.id
                  ? "border-brand bg-brand font-semibold text-[#140f00]"
                  : "border-line-2 text-body hover:border-brand hover:text-paper",
              )}
            >
              {t(item.label)}
              <span className="ml-1 font-mono text-[11px] opacity-70 max-sm:hidden">{select(item.id, "all").length}</span>
            </button>
          ))}
        </div>

        {filter === "notice" && (
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={t("공지 세부 분류")}>
            {NOTICE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                data-notice-tab={item.id}
                aria-pressed={notice === item.id}
                onClick={() => { setNotice(item.id); setExpanded(false); }}
                className={cn(
                  "min-h-11 cursor-pointer whitespace-nowrap rounded-[3px] border px-2.5 text-[12px] transition-colors sm:px-3 sm:text-[13px]",
                  notice === item.id ? "border-brand/60 text-brand" : "border-line text-mute hover:border-line-4 hover:text-paper",
                )}
              >
                {t(item.label)}
                <span className="ml-1 font-mono text-[11px] opacity-70">{select("notice", item.id).length}</span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 border-t border-line" data-news-list>
          {list.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              hidden={!expanded && index >= PAGE_SIZE}
              className="flex items-start justify-between gap-6 border-b border-line py-5 no-underline transition-colors hover:bg-ink-3/60 [&[hidden]]:hidden"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[11px] tracking-[0.06em] text-brand">
                  {item.kinds.map((kind) => t(KIND_LABEL[kind])).join(" · ")}
                  {item.kinds[0] === "blog" ? ` · ${t("XCONDA 허브")}` : ""}
                  {item.tag ? ` · ${local(item.tag)}` : ""}
                </span>
                <span className="text-[15px] font-medium leading-relaxed text-paper">{local(item.title)}</span>
                <span className="text-[13px] leading-relaxed text-mute">{local(item.summary)}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <time dateTime={item.date} className="font-mono text-[12px] tabular-nums text-faint">
                  {item.date.replace(/-/g, ".")}
                </time>
                <span aria-hidden="true" className="text-brand">{item.external ? "↗" : "→"}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {!expanded && list.length > PAGE_SIZE && (
            <button
              type="button"
              data-news-more
              onClick={() => setExpanded(true)}
              className="min-h-11 cursor-pointer rounded-[3px] border border-line-2 px-5 text-body transition-colors hover:border-brand hover:text-brand"
            >
              {t("소식 더 보기")} <span className="font-mono text-xs text-faint">+{list.length - PAGE_SIZE}</span>
            </button>
          )}
          <a href="news/" className="inline-flex min-h-11 items-center text-paper underline-offset-4 hover:text-brand">
            {t("큐브베리 소식 전체 보기")} →
          </a>
          {hubLink && (
            <a href={hubLink.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-paper underline-offset-4 hover:text-brand">
              {t(hubLink.label)} ↗
            </a>
          )}
        </div>

        <Reveal className="mt-14 rounded-[4px] border border-line bg-ink-3 p-6 sm:p-8">
          <div id="media-kit">
            <span className="eyebrow">MEDIA KIT</span>
            <h3 className="m-0 mt-2 text-xl font-semibold tracking-[-0.01em] text-paper">
              {t("미디어 키트")}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">
              {t(
                "CI·로고, 대표 프로필, 공식 스틸은 취재·인터뷰 문의 시 보내드립니다. ceo@cubeberry.ai로 연락 주세요.",
              )}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {KIT_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-1 rounded-[4px] border border-line p-4"
                >
                  <span className="text-sm font-medium text-paper">{t(item.title)}</span>
                  <span className="font-mono text-[11px] text-faint">{item.format}</span>
                  <span className="text-[12px] text-brand">{t("요청 시 제공")}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={kitMail}
                className="rounded-[3px] bg-brand px-5 py-3 text-sm font-semibold text-[#140f00] transition-colors hover:bg-brand-light"
              >
                {t("미디어 키트 요청")}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="rounded-[3px] border border-line-4 px-5 py-3 text-sm text-paper transition-colors hover:border-brand hover:text-brand"
              >
                {t("취재·인터뷰 문의")}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
