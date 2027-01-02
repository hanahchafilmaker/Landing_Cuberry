import { Fragment, createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { meta, type Vars } from "./messages.ts";
import { langFromPath, translate, type Lang } from "./translate.ts";

type LanguageContextValue = {
  lang: Lang;
  /** 문구를 화면 언어로 바꾼다: t("연혁") → "Milestones" */
  t: (text: string, vars?: Vars) => string;
  /** 저장소 루트 기준 상대경로(images/a.jpg)를 이 쪽에서 열리는 주소로 바꾼다(/en/ 에서는 ../images/a.jpg). */
  asset: (path?: string) => string;
};

const assetFor = (lang: Lang) => (path?: string) =>
  path && lang === "en" && !/^(?:[a-z][a-z0-9+.-]*:|\/|#|\.)/i.test(path) ? `../${path}` : (path ?? "");

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ko",
  t: (text, vars) => translate(text, "ko", vars),
  asset: assetFor("ko"),
});

/**
 * 한영 번역 제공자. 언어는 주소가 정한다: `/` 는 한국어, `/en/` 은 영어.
 * canonical · hreflang · 공유 메타는 빌드(scripts/build-pages.mjs)가 쪽마다 HTML 에 적어 둔다.
 * 그래야 스크립트를 실행하지 않는 검색·AI 로봇도 같은 값을 읽는다.
 */
export function LanguageProvider({ lang: fixed, children }: { lang?: Lang; children: React.ReactNode }) {
  const lang = fixed ?? langFromPath(typeof window === "undefined" ? "/" : window.location.pathname);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("data-lang", lang);
    document.title = meta[lang].title;
  }, [lang]);

  const t = useCallback((text: string, vars?: Vars) => translate(text, lang, vars), [lang]);
  const value = useMemo<LanguageContextValue>(() => ({ lang, t, asset: assetFor(lang) }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  return useContext(LanguageContext);
}

/**
 * 줄바꿈이 들어간 문구용 컴포넌트.
 * 번역문의 줄 수가 달라도 <br /> 로 나눠 그린다.
 *   <T text={"목표와 일정, 예산을 먼저\n정리하는 제작 구조"} />
 */
export function T({ text, vars }: { text: string; vars?: Vars }) {
  const { t } = useI18n();
  const lines = t(text, vars).split("\n");
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={`${index}-${line}`}>
          {index > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
