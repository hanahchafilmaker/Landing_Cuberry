import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/LanguageContext";
import { browserLanguages, langFromBrowser, langHref, readStoredLang, writeStoredLang } from "@/i18n/translate";

/**
 * 국문 첫 화면에 온 영어권 방문자에게 영문판을 한 줄로 알려 준다.
 * 자동으로 옮기지 않는 까닭: 검색 로봇도 영어 환경으로 접속하므로 국문 첫 화면이 색인에서 빠질 수 있다.
 */
export function LangSuggest() {
  const { lang } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(lang === "ko" && !readStoredLang() && langFromBrowser(browserLanguages()) === "en");
  }, [lang]);

  if (!show) return null;
  return (
    <div lang="en" className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line-3 bg-ink-3 py-1 pl-5 pr-1 text-sm text-paper shadow-2xl">
      <a href={langHref("ko", "en")} onClick={() => writeStoredLang("en")} className="whitespace-nowrap py-2.5 text-brand no-underline">
        View in English →
      </a>
      <button
        type="button"
        aria-label="Keep Korean"
        onClick={() => { writeStoredLang("ko"); setShow(false); }}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-lg text-mute hover:text-paper"
      >
        ×
      </button>
    </div>
  );
}
