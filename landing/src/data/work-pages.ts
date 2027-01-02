// 작품마다 있는 소개 쪽(works/{slug}/) 목록 — 내용은 landing/pages/works.json 이 정본이다.
import works from "../../pages/works.json";

export interface WorkPage {
  slug: string;
  /** [한국어, 영어] */
  title: string[];
  type: string[];
  year: string;
}

export const workPages: WorkPage[] = works.map(({ slug, title, type, year }) => ({ slug, title, type, year }));

/** 어드민·드라이브 카드의 제목은 표기가 제각각이라, 작품을 알아보는 규칙을 따로 둔다. */
const PATTERNS: Record<string, RegExp> = {
  "iel-in-wonderland": /이상한\s*나라의\s*이엘|이엘\s*원더랜드|\bi?el\s*in\s*wonderland/i,
  "korean-war-mobile-trauma-center": /이동\s*외[상과]\s*(?:센터|병원)|mobile\s*trauma\s*center/i,
  "cold-sight": /콜드\s*사이트|cold\s*(?:sight|site)/i,
  "division-0": /디비전\s*(?:0|제로)|division[\s_-]*(?:0|zero)/i,
  "hometown-legends-gumiho": /구미호|hometown\s*(?:of\s*)?legends|nine\s*tailed|gumiho/i,
  "mokguryeong-police-post": /목구령|mokguryeong/i,
  "sacred-relics": /〈성물〉|sacred\s*relics/i,
  "tv-fairy-tale-happy-world": /TV\s*동화|행복한\s*세상|fairy\s*tale/i,
};

/** 카드 제목에 맞는 작품 소개 쪽. 없으면 undefined. */
export function workPageFor(title: string): WorkPage | undefined {
  return workPages.find((page) => PATTERNS[page.slug]?.test(title));
}
