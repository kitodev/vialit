import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Lang } from './i18n';

export { renderHead, renderSitemap, renderRobots } from './seo';
export { languages, langPath } from './i18n';

/** Renders the page to static HTML for one language (build-time prerendering). */
export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
}
