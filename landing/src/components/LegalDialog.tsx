import { useCallback, useEffect, useRef, useState } from "react";
import { privacyPolicy, termsOfService, type LegalDoc } from "@/data/legal";
import { useI18n } from "@/i18n/LanguageContext";

/**
 * 법적 고지 모달 — 푸터 링크(#privacy · #terms)와 주소 해시로 연다.
 * /privacy · /terms 직접 주소는 서버 라우팅이 필요해 아직 열지 않는다
 * (design-incoming/cuberry-v3-20270101/README.md 남은 결정 참고).
 */

type LegalKey = "privacy" | "terms";

const DOCS: Record<LegalKey, LegalDoc> = {
  privacy: privacyPolicy,
  terms: termsOfService,
};

function keyFromHash(): LegalKey | null {
  if (typeof window === "undefined") return null;
  if (window.location.hash === "#privacy") return "privacy";
  if (window.location.hash === "#terms") return "terms";
  return null;
}

export function LegalDialog() {
  const { t } = useI18n();
  const [openKey, setOpenKey] = useState<LegalKey | null>(() => keyFromHash());
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = () => setOpenKey(keyFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openKey && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    if (!openKey && dialog.open) dialog.close();
  }, [openKey]);

  const close = useCallback(() => {
    setOpenKey(null);
    try {
      const url = new URL(window.location.href);
      url.hash = "";
      window.history.pushState(window.history.state, "", url.toString());
    } catch {
      /* 주소를 못 바꾸는 환경에서도 닫기는 유지한다 */
    }
  }, []);

  const doc = openKey ? DOCS[openKey] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="legal-title"
      onClose={() => setOpenKey(null)}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
      className="m-auto max-h-[86vh] w-[min(720px,calc(100vw-32px))] rounded-[6px] border border-line bg-ink-2 p-0 text-body backdrop:bg-black/70"
    >
      {doc && (
        <div className="max-h-[86vh] overflow-y-auto p-6 sm:p-9">
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="eyebrow">{t(doc.meta)}</span>
              <h2
                id="legal-title"
                className="m-0 mt-2 text-2xl font-bold tracking-[-0.02em] text-paper"
              >
                {t(doc.title)}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t("닫기")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-line-2 text-paper transition-colors hover:border-brand hover:text-brand"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {doc.sections.map((section) => (
            <section key={section.heading} className="mt-7">
              <h3 className="m-0 text-[15px] font-semibold text-paper">{t(section.heading)}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-2 text-sm leading-relaxed text-mute">
                  {t(paragraph)}
                </p>
              ))}
            </section>
          ))}
        </div>
      )}
    </dialog>
  );
}
