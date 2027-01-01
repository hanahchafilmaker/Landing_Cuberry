import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { businessServices } from "@/data/content";
import { useI18n } from "@/i18n/LanguageContext";

/**
 * 사업 — 통합 시안 v3의 SERVICES(영상 제작 · 교육·특강 · 공공·조달 협력).
 * 각 카드의 문의 링크는 문의 탭(#contact)으로 이어진다.
 */
export function Services() {
  const { t } = useI18n();

  return (
    <section id="business" className="section">
      <div className="shell">
        <SectionHeading label="SERVICES" title={t("큐브베리와 함께하는 일")} />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {businessServices.map((service, i) => (
            <Reveal
              key={service.title}
              delay={i + 1}
              className="flex h-full flex-col gap-3 rounded-[4px] border border-line bg-ink-3 p-6"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-brand">
                {service.num}
              </span>
              <h3 className="m-0 text-lg font-semibold tracking-[-0.01em] text-paper">
                {t(service.title)}
              </h3>
              <p className="m-0 text-sm leading-relaxed text-mute">{t(service.desc)}</p>
              <p className="m-0 mt-auto pt-2 text-[13px] text-faint">{t(service.proof)}</p>
              <a
                href="#contact"
                className="text-sm font-medium text-paper underline-offset-4 transition-colors hover:text-brand"
              >
                {t(service.cta)} →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
