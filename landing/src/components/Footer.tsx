import { footerGroups, offices, settings as defaults } from "@/data/content";
import { useContent } from "@/cms/ContentContext";
import { Logo } from "@/components/Logo";
import { useI18n } from "@/i18n/LanguageContext";

/**
 * 푸터 — 회사 정보와 v3 메뉴 5개 그룹(회사 · 작품 · 사업 · 제작 기술 · 소식),
 * 사업자 정보·연락처를 첫 열에 그대로 박아둔다.
 */
export function Footer() {
  const { settings } = useContent();
  const { t } = useI18n();
  const telHref = `tel:${settings.phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="shell grid gap-8 py-14 text-[13px] text-mute sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div className="flex flex-col gap-2">
          <Logo brand={settings.brand} className="text-[15px]" />
          <span>
            {t("{legal} · 대표 {ceo}", { legal: t(defaults.legalName), ceo: t(defaults.ceo) })}
          </span>
          <span>{t("사업자등록번호 {bizNo}", { bizNo: defaults.bizNo })}</span>
          <span>{t(offices[0].address)}</span>
          <span className="flex flex-wrap gap-x-2">
            <a
              href={`mailto:${settings.email}`}
              className="text-body transition-colors hover:text-paper"
            >
              {settings.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={telHref}
              className="text-body transition-colors hover:text-paper"
            >
              {settings.phone}
            </a>
          </span>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-2">
            <a href={group.href} className="text-paper no-underline transition-colors hover:text-brand">
              {t(group.title)}
            </a>
            {group.lines.map((line) => (
              <span key={line}>{t(line)}</span>
            ))}
          </div>
        ))}
      </div>

      <div className="shell flex flex-wrap gap-x-5 gap-y-2 pb-8 text-[13px]">
        <a
          href="https://www.xconda.ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-body no-underline transition-colors hover:text-paper"
        >
          XCONDA ↗
        </a>
        <a
          href="https://hub.xconda.ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-body no-underline transition-colors hover:text-paper"
        >
          {t("XCONDA 허브 ↗")}
        </a>
        {[["company/", "회사 소개"], ["works/", "작품"], ["news/", "소식"], ["faq/", "자주 묻는 질문"]].map(([href, label]) => (
          <a key={href} href={href} className="text-body no-underline transition-colors hover:text-paper">
            {t(label)}
          </a>
        ))}
        <a href="#privacy" className="text-body no-underline transition-colors hover:text-paper">
          {t("개인정보처리방침")}
        </a>
        <a href="#terms" className="text-body no-underline transition-colors hover:text-paper">
          {t("이용약관")}
        </a>
        <a href="#media-kit" className="text-body no-underline transition-colors hover:text-paper">
          {t("미디어 키트")}
        </a>
      </div>

      <div className="shell flex flex-col items-start justify-between gap-3 border-t border-line py-6 font-mono text-[11px] text-faint sm:flex-row sm:items-center">
        <span>
          {t("© {year} {brand} · {brandKo} — Imagine Speaks, AI Completes.", {
            year: String(typeof window === "undefined" ? 2027 : new Date().getFullYear()),
            brand: settings.brand,
            brandKo: t(settings.brandKo),
          })}
        </span>
        <span>GWANGJU</span>
      </div>
    </footer>
  );
}
