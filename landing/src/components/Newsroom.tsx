import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { newsItems, type NewsItem, type NewsKind } from "@/data/news";
import { useContent } from "@/cms/ContentContext";
import { useI18n } from "@/i18n/LanguageContext";

/**
 * 소식 — 통합 시안 v3의 NEWSROOM.
 *   · 전체 탭에서는 공지·언론에 겹치는 제목을 하나로 합쳐 보여준다
 *   · XCONDA 공지·인사이트는 허브 정본으로 링크한다
 *   · 미디어 키트는 ZIP 실파일이 없어 메일 요청으로 받는다(가짜 다운로드 금지)
 */

type Filter = "all" | "notice" | "press" | "insight" | "kit";

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "전체" },
  { id: "notice", label: "공지" },
  { id: "press", label: "언론·홍보" },
  { id: "insight", label: "인사이트" },
  { id: "kit", label: "미디어 키트" },
];

const KIND_LABEL: Record<NewsKind, string> = {
  notice: "공지",
  xnotice: "공지 · XCONDA",
  press: "언론·홍보",
  insight: "인사이트",
};

interface MergedItem extends NewsItem {
  kinds: NewsKind[];
}

function mergedAll(): MergedItem[] {
  const seen = new Map<string, MergedItem>();
  const sorted = [...newsItems].sort((a, b) => b.date.localeCompare(a.date));
  for (const item of sorted) {
    const existing = seen.get(item.title);
    if (existing) {
      if (!existing.kinds.includes(item.kind)) existing.kinds.push(item.kind);
      if (!existing.body && item.body) existing.body = item.body;
      if (!existing.href && item.href) existing.href = item.href;
    } else {
      seen.set(item.title, { ...item, kinds: [item.kind] });
    }
  }
  return [...seen.values()];
}

const KIT_ITEMS = [
  { title: "CI · 로고 패키지", format: "SVG · PNG" },
  { title: "대표 프로필 · 약력", format: "PHOTO · KO/EN BIO" },
  { title: "공식 스틸 · 행사 이미지", format: "HIGH-RES" },
];

export function Newsroom() {
  const { t } = useI18n();
  const { settings } = useContent();
  const [filter, setFilter] = useState<Filter>("all");

  // #media-kit 주소로 들어오면 미디어 키트 패널을 연다.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#media-kit") setFilter("kit");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const counts = useMemo<Record<Filter, number>>(
    () => ({
      all: mergedAll().length,
      notice: newsItems.filter((n) => n.kind === "notice" || n.kind === "xnotice").length,
      press: newsItems.filter((n) => n.kind === "press").length,
      insight: newsItems.filter((n) => n.kind === "insight").length,
      kit: 0,
    }),
    [],
  );

  const list: MergedItem[] = useMemo(() => {
    if (filter === "all") return mergedAll();
    if (filter === "notice")
      return newsItems
        .filter((n) => n.kind === "notice" || n.kind === "xnotice")
        .map((n) => ({ ...n, kinds: [n.kind] }));
    if (filter === "press" || filter === "insight")
      return newsItems.filter((n) => n.kind === filter).map((n) => ({ ...n, kinds: [n.kind] }));
    return [];
  }, [filter]);

  const kitMail = `mailto:${settings.email}?subject=${encodeURIComponent(t("[CUBEBERRY] 미디어 키트 요청"))}`;

  return (
    <section id="news" className="section">
      <div className="shell">
        <SectionHeading label="NEWSROOM" title={t("큐브베리 소식")} />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label={t("소식 분류")}>
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={
                filter === item.id
                  ? "rounded-full border border-brand bg-brand px-4 py-2 text-sm font-semibold text-[#140f00]"
                  : "rounded-full border border-line-2 px-4 py-2 text-sm text-body transition-colors hover:border-brand hover:text-paper"
              }
            >
              {t(item.label)}
              {counts[item.id] > 0 && (
                <span className="ml-1.5 font-mono text-[11px] opacity-70">{counts[item.id]}</span>
              )}
            </button>
          ))}
        </div>

        {filter === "kit" ? (
          <Reveal className="mt-8 rounded-[4px] border border-line bg-ink-3 p-6 sm:p-8">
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
        ) : (
          <div className="mt-8 border-t border-line">
            {list.map((item) => {
              const kindLabel = item.kinds.map((kind) => t(KIND_LABEL[kind])).join(" · ");
              const head = (
                <>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-brand">
                      {kindLabel}
                      {item.tag ? ` · ${t(item.tag)}` : ""}
                    </span>
                    <span className="text-[15px] font-medium leading-relaxed text-paper">
                      {t(item.title)}
                    </span>
                  </span>
                  <time className="shrink-0 font-mono text-[12px] text-faint">{item.date}</time>
                </>
              );
              if (item.href) {
                return (
                  <a
                    key={`${item.kind}-${item.date}-${item.title}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-6 border-b border-line py-5 no-underline transition-colors hover:bg-ink-3/60"
                  >
                    {head}
                    <span aria-hidden="true" className="shrink-0 text-brand">
                      ↗
                    </span>
                  </a>
                );
              }
              return (
                <details
                  key={`${item.kind}-${item.date}-${item.title}`}
                  className="border-b border-line"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                    {head}
                  </summary>
                  {item.body && (
                    <p className="m-0 max-w-3xl pb-6 text-sm leading-relaxed text-mute">
                      {t(item.body)}
                    </p>
                  )}
                </details>
              );
            })}
            {filter === "notice" && (
              <p className="py-5 text-sm text-mute">
                {t("XCONDA 공지 — 본문은 허브 정본에서 관리합니다")}{" "}
                <a
                  href="https://hub.xconda.ai/notice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper underline-offset-4 hover:text-brand"
                >
                  hub.xconda.ai/notice ↗
                </a>
              </p>
            )}
            {filter === "insight" && (
              <p className="py-5 text-sm text-mute">
                {t("인사이트는 XCONDA 허브에 정본으로 쌓입니다")}{" "}
                <a
                  href="https://hub.xconda.ai/post/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper underline-offset-4 hover:text-brand"
                >
                  {t("허브 인사이트 전체 보기")} ↗
                </a>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
