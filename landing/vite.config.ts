import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { buildStructuredData } from "./src/seo/structured-data.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_DIR = path.resolve(__dirname, "dist");

// 개발 서버(npm run dev:landing)에서 API·정적 자산은 Node 서버(npm start, 8080)로 넘긴다.
const API_TARGET = process.env.CUBERRY_API || "http://127.0.0.1:8080";
const proxied = ["/api", "/cms-bridge.js", "/images", "/portfolio_thumbs", "/team_portraits", "/uploads", "/us-ad-rere.mp4"];

// 국문은 `/`, 영문은 `/en/` 이다. 두 쪽이 서로의 번역임을 검색엔진이 알 수 있게 hreflang 을 넣는다.
// (HTML 에 직접 써 두면 Vite 가 rel="alternate" 를 번들 대상으로 오해하므로 빌드 단계에서 주입한다)
// 주소는 **공식 주소 절대경로**로, 각 언어의 canonical 과 똑같이 적는다.
function injectLanguageAlternates(): Plugin {
  return {
    name: "cuberry-language-alternates",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const links = [
          '    <link rel="alternate" hreflang="ko" href="https://www.cuberry.kr/" />',
          '    <link rel="alternate" hreflang="en" href="https://www.cuberry.kr/en/" />',
          '    <link rel="alternate" hreflang="x-default" href="https://www.cuberry.kr/" />',
          "  </head>",
        ].join("\n");
        return html.replace("  </head>", links);
      },
    },
  };
}

// 구조화 데이터(JSON-LD) 주입 — 회사(Organization)만 손으로 적혀 있는 원본에,
// 사이트(WebSite) · 제작 상품(OfferCatalog) · FAQ(FAQPage)를 **content.ts 값으로 생성**해 더한다.
// 화면 문구를 content.ts 에서 고치면 검색엔진이 읽는 값도 같은 빌드에서 함께 바뀐다.
// 상품 가격처럼 숫자가 필요한 값은 priceToKrw 가 "118만원~" → 1180000 으로 변환한다.
function injectStructuredData(): Plugin {
  return {
    name: "cuberry-structured-data",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        // "</script>" 가 데이터 안에 들어가면 스크립트가 조기 종료되므로 이스케이프한다.
        const json = JSON.stringify(buildStructuredData(), null, 2).replace(/<\//g, "<\\/");
        const block = [
          '    <script type="application/ld+json" data-cuberry-structured="graph">',
          ...json.split("\n").map((line) => `      ${line}`),
          "    </script>",
          "  </head>",
        ].join("\n");
        return html.replace("  </head>", block);
      },
    },
  };
}

// 여기서 나온 landing/dist/index.html 을 저장소 루트 index.html · en/index.html 로 옮기는 일은
// scripts/build-pages.mjs 가 한다(화면의 글을 HTML 에 채워 넣고 글마다의 쪽도 함께 만든다).
// 그래서 빌드는 vite 를 바로 부르지 않고 항상 `npm run build:landing` 으로 한다.

// https://vite.dev/config/
export default defineConfig({
  root: __dirname,
  base: "./",
  // 이미지는 저장소 루트 images/ 에 두고 상대경로(images/…)로 참조한다 → 복사할 필요가 없다.
  publicDir: false,
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    injectLanguageAlternates(),
    injectStructuredData(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: OUT_DIR,
    emptyOutDir: true,
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    proxy: Object.fromEntries(proxied.map((prefix) => [prefix, { target: API_TARGET, changeOrigin: true }])),
  },
});
