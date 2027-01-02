import { useReveal } from "./hooks/useReveal";
import { useStickyOffset } from "./hooks/useStickyOffset";
import { useI18n } from "./i18n/LanguageContext";
import { TABS } from "./tabs/config";
import { TabsProvider, useTabs } from "./tabs/TabContext";
import { Nav } from "./components/Nav";
import { TabBar } from "./components/TabBar";
import { TabPanel } from "./components/TabPanel";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Sectors } from "./components/Sectors";
import { WhatWeDo } from "./components/WhatWeDo";
import { Founder } from "./components/Founder";
import { History } from "./components/History";
import { Patents } from "./components/Patents";
import { AILab } from "./components/AILab";
import { Portfolio } from "./components/Portfolio";
import { Team } from "./components/Team";
import { Pricing } from "./components/Pricing";
import { Process } from "./components/Process";
import { Faq } from "./components/Faq";
import { Contact } from "./components/Contact";
import { Services } from "./components/Services";
import { Newsroom } from "./components/Newsroom";
import { Footer } from "./components/Footer";
import { LangSuggest } from "./components/LangSuggest";
import { LegalDialog } from "./components/LegalDialog";

/**
 * 통합 시안 v3(2027-01-01)의 메뉴 구성을 여섯 개 탭으로 나눠 담는다.
 *
 *   회사      · 히어로 → 지표 → 두 섹터 → 하는 일 → 대표 → 연혁 → 특허
 *   작품      · 작품(CMS) → 팀 → 제작 구조
 *   사업      · 서비스(영상 제작·교육·공공) → 제작 상품
 *   제작 기술 · XCONDA(Flex Board·TURN·Blocking Board)
 *   소식      · 뉴스룸(공지·언론·홍보·블로그) → 미디어 키트
 *   문의      · FAQ → 문의 폼
 *
 * 탭 구성은 landing/src/tabs/config.ts 한 곳에서 관리하고,
 * 상단 메뉴·주소 해시(#works 등)·본문 앵커가 모두 같은 정의를 따라간다.
 */
export default function App() {
  return (
    <TabsProvider>
      <Landing />
    </TabsProvider>
  );
}

function Landing() {
  useReveal();
  useStickyOffset();
  const { t } = useI18n();
  const { active } = useTabs();

  return (
    <div className="min-h-screen bg-ink">
      <a href="#main-content" className="skip-link">
        {t("본문으로 바로가기")}
      </a>
      <Nav />
      <main id="main-content">
        <TabBar />

        <TabPanel tab={TABS[0]}>
          <Hero />
          <Stats />
          <Sectors />
          <WhatWeDo />
          <Founder />
          <History />
          <Patents />
        </TabPanel>

        <TabPanel tab={TABS[1]}>
          <Portfolio />
          <Team />
          <Process />
        </TabPanel>

        <TabPanel tab={TABS[2]}>
          <Services />
          <Pricing />
        </TabPanel>

        <TabPanel tab={TABS[3]}>
          <AILab />
        </TabPanel>

        <TabPanel tab={TABS[4]}>
          <Newsroom />
        </TabPanel>

        <TabPanel tab={TABS[5]}>
          <Faq />
          <Contact />
        </TabPanel>
      </main>
      <Footer />
      <LegalDialog />
      <LangSuggest />
      <p className="sr-only" aria-live="polite">
        {t("현재 탭: {tab}", { tab: t(TABS.find((tab) => tab.id === active)?.label ?? "") })}
      </p>
    </div>
  );
}
