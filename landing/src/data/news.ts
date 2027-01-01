// ─────────────────────────────────────────────────────────────
// 소식(뉴스룸) 데이터 — cuberry.kr 통합 시안 v3(2027-01-01)에서 이식.
// 한국어 원문만 두고 영어 번역은 i18n/messages.ts 사전이 담당한다(다른 콘텐츠와 같은 규칙).
// 공지·언론에 같은 제목이 겹치는 건은 전체 탭에서 제목 기준으로 합쳐 보여준다.
// XCONDA 공지·인사이트는 허브(hub.xconda.ai) 정본으로 링크한다.
// ─────────────────────────────────────────────────────────────

export type NewsKind = "notice" | "xnotice" | "press" | "insight";

export interface NewsItem {
  kind: NewsKind;
  date: string;
  tag?: string;
  title: string;
  body?: string;
  href?: string;
}

export const newsItems: NewsItem[] = [
  { kind: "notice", date: "2026.12.22", title: "큐브베리, K-AI Startup Pitch Awards 장려상 수상", body: "K-AI Startup Pitch Awards 결선에서 AI 콘텐츠 기업으로서 장려상을 받았습니다." },
  { kind: "notice", date: "2026.12.14", title: "한국드라마제작사협회 AI 실무 교육 1기 수료 — 현업 PD 33명", body: "현업 제작자 33명과 함께 ‘촬영 전 화면 기준 설계’ 4단계 제작 순서를 XCONDA로 실습했습니다." },
  { kind: "notice", date: "2026.12.07", title: "2026 전국민 AI 페스티벌 — DDP XCONDA 체험 부스 운영", body: "12월 11~13일 DDP에서 열린 2026 전국민 AI 페스티벌에서 XCONDA AI 웹드라마 제작 체험 부스를 운영했습니다." },
  { kind: "notice", date: "2026.11.27", title: "KOCCA AI 웹드라마 4편 국내 쇼케이스", body: "KOCCA 뉴미디어 신기술 콘텐츠랩 지원작 4편을 11월 27일 국내 쇼케이스에서 공개했습니다. 상영과 패널토크가 함께 진행됐습니다." },
  { kind: "xnotice", date: "2026.12.28", title: "플렉스보드 3.0 업데이트 — 먼저 연출하고, 그다음 생성하세요", href: "https://hub.xconda.ai/notice/flexboard-3-0-update/" },
  { kind: "xnotice", date: "2026.12.24", title: "Seedance 2.6 4K + PixVerse V7, 엑스콘다에서 바로 만나보세요", href: "https://hub.xconda.ai/notice/seedance-26-4k-pixverse-v7/" },
  { kind: "xnotice", date: "2026.12.18", title: "웰컴 크레딧 500 지급 재개 안내 (신규 회원 · Verify 인증 후 자동 지급)", href: "https://hub.xconda.ai/notice/welcome-credit-resume/" },
  { kind: "xnotice", date: "2026.11.17", title: "Xconda 워크스페이스 베타 오픈: 팀 프로젝트·멤버·크레딧을 한곳에서", href: "https://hub.xconda.ai/notice/xconda-workspace-beta-open/" },
  { kind: "press", date: "2026.12.28", tag: "제품", title: "XCONDA 플렉스보드 3.0 업데이트", body: "플렉스보드가 3.0으로 업데이트되었습니다. 대본 한 장면을 컷별 스토리보드로 만드는 흐름을 다섯 단계로 정리하고, 무료 글 콘티 선검수와 @image 인물·배경 일관성을 더했습니다." },
  { kind: "press", date: "2026.12.22", tag: "수상", title: "큐브베리, K-AI Startup Pitch Awards 장려상 수상", body: "K-AI Startup Pitch Awards 결선에서 AI 콘텐츠 기업으로서 장려상을 받았습니다." },
  { kind: "press", date: "2026.12.07", tag: "행사", title: "2026 전국민 AI 페스티벌 — DDP XCONDA 체험 부스 운영", body: "12월 11~13일 DDP에서 열린 2026 전국민 AI 페스티벌에 XCONDA 체험 부스를 운영했습니다." },
  { kind: "press", date: "2026.11.27", tag: "행사", title: "KOCCA AI 웹드라마 4편 국내 쇼케이스", body: "KOCCA 뉴미디어 신기술 콘텐츠랩 지원작인 AI 웹드라마 4편을 국내 쇼케이스에서 공개했습니다. 140여 명이 참석했습니다." },
  { kind: "press", date: "2026.03.03", tag: "제품", title: "큐브베리, AI 영상 제작 플랫폼 XCONDA 글로벌 베타 런칭", body: "AI 영상 제작 SaaS 플랫폼 XCONDA의 글로벌 베타 서비스를 시작했습니다. 9컷 오토 스토리보드를 비롯한 자체 AI 툴과 외부 영상 모델을 하나의 흐름으로 통합 제공합니다." },
  { kind: "insight", date: "2026.12.29", tag: "제작 가이드", title: "플렉스보드 3.0 완벽 정리: 기존 대비 변경점·장점·5단계 사용법", href: "https://hub.xconda.ai/post/flexboard-3-0-changes-benefits-guide/" },
  { kind: "insight", date: "2026.12.26", tag: "워크플로우", title: "매 컷마다 세트장을 새로 짓지 않는 법: TURN × Blocking Board 에셋 재사용 전략", href: "https://hub.xconda.ai/post/turn-blocking-board-reusable-asset-library/" },
  { kind: "insight", date: "2026.10.24", tag: "특허·기술", title: "특허와 논두렁 아이 신발, 무슨 관계일까요? 컷 연결을 지키는 온톨로지 특허 이야기", href: "https://hub.xconda.ai/post/ontology-patent-cut-continuity/" },
  { kind: "insight", date: "2026.10.09", tag: "산업 분석", title: "AI 영상의 ‘9컷의 저주’ — 1컷당 20분 보정, 괜찮으신가요?", href: "https://hub.xconda.ai/post/ai-video-9-cut-curse/" },
];
