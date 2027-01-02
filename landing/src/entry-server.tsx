import { renderToString } from "react-dom/server";
import App from "./App";
import { ContentProvider } from "./cms/ContentContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import type { Lang } from "./i18n/translate";

/**
 * 첫 화면을 HTML 글로 미리 그린다(scripts/build-pages.mjs 가 부른다).
 * 스크립트를 실행하지 않는 검색·AI 로봇도 방문자와 같은 글을 읽게 하려는 것이다.
 * 방문자에게는 번들이 뜨면서 어드민 값이 반영된 화면으로 바뀐다.
 */
export function render(lang: Lang): string {
  return renderToString(
    <LanguageProvider lang={lang}>
      <ContentProvider>
        <App />
      </ContentProvider>
    </LanguageProvider>,
  );
}
