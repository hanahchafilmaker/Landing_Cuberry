import {
  faqs as defaultFaqs,
  services as defaultServices,
  settings as defaultSettings,
  team as defaultTeam,
  works as defaultWorks,
  type Accent,
  type Faq,
  type Service,
  type TeamMember,
} from "@/data/content";
import { assetUrl, type CmsContent, type CmsPortfolio } from "./api";

// 화면이 쓰는 형태(뷰 모델). 기본값은 data/content.ts, 어드민 저장값이 오면 덮어쓴다.
export type SiteSettings = {
  brand: string;
  /** 국문 표기(큐브베리) — 영문 브랜드가 어드민에서 바뀌어도 푸터·접근성 라벨에 쓴다 */
  brandKo: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroNote: string;
  email: string;
  phone: string;
};

export type PortfolioCard = {
  key: string;
  title: string;
  category: string;
  year: string;
  description: string;
  thumbnailUrl: string;
  tags: string[];
  videoUrl?: string;
  fallbackUrl?: string;
  /** 드라이브 영상·mp4 처럼 바로 재생되는 링크인지 (아니면 외부 링크 아이콘) */
  playable: boolean;
  /** Drive 자동 동기화 영상은 사이트 안에서 개별 파일의 플레이어를 연다. */
  driveVideo?: boolean;
  /** 카드에 붙는 짧은 배지(버전 수·9:16·언어/자막 등) — Drive 작품에서만 쓴다 */
  badges?: string[];
  /** 세로 영상은 카드 액자를 9:16 으로 그린다 */
  aspect?: "portrait" | "landscape";
  /** 같은 작품의 변형 수(플레이어에서 고를 수 있다) */
  variantCount?: number;
  /** 탭·칩 필터용 분류 — Drive 작품에서만 채워진다 */
  categorySlug?: string;
  section?: string;
  /** 검색에 쓰는 소문자 문자열(제목·파일명·한글 별칭·언어) */
  searchText?: string;
  /** 드라이브 썸네일이 새까만 프레임이라 사진 대신 브랜드 카드로 그린다 */
  thumbnailBlank?: boolean;
};

export type SiteService = Service & { key: string };
export type SiteTeamMember = TeamMember & { key: string };
export type SiteFaq = Faq & { key: string };

export type SiteContent = {
  settings: SiteSettings;
  services: SiteService[];
  works: PortfolioCard[];
  team: SiteTeamMember[];
  faqs: SiteFaq[];
  /** 어드민 API 값이 반영됐는지 (테스트·디버깅용) */
  fromCms: boolean;
};

/**
 * 홈페이지에 보이지 않기로 한 작품(2027-01-02 대표님 결정: 광고 3편).
 * 어드민·DB 기록은 지우지 않고 화면에서만 뺀다. 다시 보이려면 여기서 지우면 된다.
 */
const HIDDEN_WORKS = [/비치오네|bicione/i, /지메틱|siematic/i, /셀렉스|sellect|selex/i];
const isHiddenWork = (title?: string) => HIDDEN_WORKS.some((pattern) => pattern.test(String(title || "")));

const isPlayable = (url?: string) =>
  Boolean(url) && (/drive\.google\.com/.test(url!) || /\.(mp4|webm|mov)(\?|#|$)/i.test(url!) || /youtu\.?be|vimeo\.com/.test(url!));

const splitTags = (value?: string) =>
  String(value || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

export const defaultContent: SiteContent = {
  settings: { ...defaultSettings },
  services: defaultServices.map((s) => ({ ...s, key: s.slug })),
  works: defaultWorks.map((w) => ({
    key: `work-${w.title}`,
    title: w.title,
    category: w.category,
    year: w.year,
    description: w.description,
    thumbnailUrl: w.thumbnailUrl,
    tags: w.tags,
    fallbackUrl: w.fallbackUrl,
    videoUrl: w.videoUrl,
    playable: isPlayable(w.videoUrl),
  })),
  team: defaultTeam.map((m) => ({ ...m, key: m.name })),
  faqs: defaultFaqs.map((f) => ({ ...f, key: f.q })),
  fromCms: false,
};

const ACCENTS: Accent[] = ["lime", "amber", "violet"];
function toAccent(value: string | undefined, index: number): Accent {
  const v = String(value || "").toLowerCase();
  if (v === "lime" || v === "green") return "lime";
  if (v === "amber" || v === "orange" || v === "yellow") return "amber";
  if (v === "violet" || v === "purple") return "violet";
  return ACCENTS[index % ACCENTS.length];
}

function isDriveFolderUrl(value?: string): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.hostname.toLowerCase() === "drive.google.com" &&
      /^\/(?:drive\/(?:u\/\d+\/)?folders|folderview|embeddedfolderview)(?:\/|$)/i.test(decodeURIComponent(url.pathname));
  } catch {
    return false;
  }
}

function portfolioCard(item: CmsPortfolio): PortfolioCard {
  const rawVideoUrl = item.videoUrl ? assetUrl(item.videoUrl) : undefined;
  const thumbnailUrl = assetUrl(item.thumbnailUrl);
  const videoUrl = isDriveFolderUrl(rawVideoUrl) ? undefined : rawVideoUrl;
  return {
    key: `p-${item.id}`,
    title: item.title,
    category: item.category || "WORK",
    year: item.year || "",
    description: item.description || "",
    thumbnailUrl: isDriveFolderUrl(thumbnailUrl) ? "" : thumbnailUrl,
    tags: splitTags(item.tags).map((t) => t.toUpperCase()),
    videoUrl,
    playable: isPlayable(videoUrl),
  };
}

const defaultBioByName = new Map(defaultTeam.map((m) => [m.name, m.career.join("\n")]));

function isStaleSeedTeam(list?: CmsContent["team"]): boolean {
  if (!Array.isArray(list) || list.length === 0) return false;
  if (list.length <= 5 && list.some((p) => p.name === "프로젝트 감독·제작진")) return true;
  if (
    list.length === 12 &&
    list.every((p) => defaultBioByName.has(p.name) && String(p.bio || "").trim() === defaultBioByName.get(p.name))
  ) {
    return true;
  }
  return false;
}

/** 어드민 공개 콘텐츠(/api/public/content)를 화면 뷰 모델로 바꾼다. 빠진 부분은 기본값을 유지한다. */
export function mapCmsContent(data: CmsContent | null | undefined): SiteContent {
  if (!data || typeof data !== "object") return defaultContent;
  const base = defaultContent;
  const s = data.settings || {};
  const isLegacySeedSettings = s.brandName?.trim() === "CUBERRY" && s.heroTitle?.trim() === "MAKE IT MOVE.";
  const settings: SiteSettings = isLegacySeedSettings
    ? { ...base.settings }
    : {
        ...base.settings,
        brand: s.brandName?.trim() || base.settings.brand,
        eyebrow: s.heroEyebrow?.trim() || base.settings.eyebrow,
        heroTitle: s.heroTitle?.trim() || base.settings.heroTitle,
        heroSubtitle: s.heroSubtitle?.trim() || base.settings.heroSubtitle,
        heroNote: s.heroNote?.trim() || base.settings.heroNote,
        email: s.contactEmail?.trim() || base.settings.email,
        phone: s.contactPhone?.trim() || base.settings.phone,
      };

  const services: SiteService[] | undefined = data.services?.map((item, index) => {
    const known = defaultServices.find((d) => d.slug === item.slug);
    const description = item.description || "";
    return {
      key: `s-${item.id}`,
      slug: item.slug || `plan-${index + 1}`,
      name: item.name,
      tier: (item.slug || known?.tier || `PLAN ${index + 1}`).toUpperCase(),
      price: item.price || "",
      duration: item.duration || "",
      desc: description,
      // 기본 3종은 디자인의 상세 구성 목록을, 새 상품은 설명을 "·" 로 나눠 목록으로 보여준다.
      features: known?.features ?? description.split(/[·,]/).map((t) => t.trim()).filter(Boolean),
      accent: toAccent(item.accent, index),
      badge: known?.badge ?? null,
    };
  });

  // 예전 Drive 시드/DB 행은 삭제하지 않되 랜딩에선 쓰지 않는다. Drive 영상은 별도 폴더 연동이 정본이다.
  const works = data.portfolio
    ?.filter((item) => !isHiddenWork(item.title) && item.source !== "drive" && !String(item.landingSlot || "").startsWith("drive-"))
    .map(portfolioCard);

  const rawTeam = isStaleSeedTeam(data.team)
    ? defaultTeam.map((m, idx) => ({
        id: idx + 1,
        name: m.name,
        role: `${m.role} · ${m.org}`,
        bio: m.career.join("\n"),
        photoUrl: `/${m.image.replace(/^\/+/, "")}`,
        photoPosition: m.photoPosition ?? 0,
      }))
    : data.team;

  const team: SiteTeamMember[] | undefined = rawTeam?.map((person) => {
    const [role, ...orgParts] = String(person.role || "").split(" · ");
    return {
      key: `t-${person.id}`,
      name: person.name,
      role: role || "",
      org: orgParts.join(" · "),
      career: String(person.bio || "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      image: assetUrl(person.photoUrl),
      photoPosition: Number(person.photoPosition) || 0,
    };
  });

  const faqs: SiteFaq[] | undefined = data.faqs?.map((faq) => ({
    key: `f-${faq.id}`,
    q: faq.question,
    a: faq.answer,
  }));

  return {
    settings,
    services: services ?? base.services,
    works: works ?? base.works,
    team: team ?? base.team,
    faqs: faqs ?? base.faqs,
    fromCms: true,
  };
}
