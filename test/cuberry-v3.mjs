// cuberry-v3 시안 수정본 회귀 검사 — 되돌리면 안 되는 표기·연동이 다시 들어오지 않게 막는다.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(path.join(root, "design-incoming/cuberry-v3-20270101/index.html"), "utf8");

let failed = 0;
const absent = (label, needle) => {
  const ok = !html.includes(needle);
  console.log(`${ok ? "ok" : "FAIL"} 없음: ${label}`);
  if (!ok) failed += 1;
};
const present = (label, needle) => {
  const ok = html.includes(needle);
  console.log(`${ok ? "ok" : "FAIL"} 있음: ${label}`);
  if (!ok) failed += 1;
};

absent("XCONDA 공개 예정일", "2027.01.18");
absent("K-AI 상금 금액", "400만");
absent("K-AI 상금 금액(영문)", "KRW 4 million");
absent("없는 문의 엔드포인트", "/api/inquiries");
absent("미확인 포트폴리오 편수", "51편");
absent("뉴스레터 가짜 구독 폼", "nlForm");
absent("미디어 키트 가짜 다운로드", "kitBtn");
absent("개편 고정 공지", "pinned:true");
present("실제 문의 엔드포인트", "/api/partnership");
present("폼 토큰 발급", "/api/form-token");
present("KOCCA 쇼케이스 날짜", "2026.11.27");
present("특허 지표", "등록 4 · 가출원 1");

if (failed) {
  console.error(`\n[cuberry-v3] ${failed}건 실패`);
  process.exit(1);
}
console.log("\n[cuberry-v3] 전부 통과");
