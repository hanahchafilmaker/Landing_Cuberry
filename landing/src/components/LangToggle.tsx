import { cn } from "@/utils/cn";
import { useI18n } from "@/i18n/LanguageContext";
import { LANGS, langHref, writeStoredLang } from "@/i18n/translate";

interface LangToggleProps {
  className?: string;
}

/**
 * 헤더의 KO / EN 전환. 언어마다 주소가 따로 있어(`/` · `/en/`) 버튼이 아니라 링크다.
 * 검색 로봇도 이 링크를 따라 다른 언어 쪽을 찾는다. 방문자가 고른 언어는 기억한다.
 */
export function LangToggle({ className }: LangToggleProps) {
  const { lang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t("언어 선택")}
      data-lang-toggle={lang}
      className={cn(
        "flex items-center gap-0.5 rounded-[3px] border border-line-2 p-0.5",
        className,
      )}
    >
      {LANGS.map((value) => {
        const on = lang === value;
        return (
          <a
            key={value}
            href={langHref(lang, value)}
            lang={value}
            hrefLang={value}
            aria-current={on ? "true" : undefined}
            onClick={(event) => {
              writeStoredLang(value);
              // 보던 탭(#works 등)을 그대로 이어서 연다.
              event.currentTarget.hash = window.location.hash;
            }}
            className={cn(
              "flex min-h-7 items-center rounded-[2px] px-2 py-1 font-mono text-[11px] tracking-[0.12em] no-underline transition-colors duration-200",
              on ? "bg-paper font-medium text-ink" : "text-mute hover:text-paper",
            )}
          >
            {value.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}
