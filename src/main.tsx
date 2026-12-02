import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/600.css';
import '@fontsource/source-sans-3/700.css';
import './styles/tokens.css';
import './styles/global.css';
import { App } from './App';
import { langFromPath } from './i18n';

const lang = langFromPath(window.location.pathname);
document.documentElement.lang = lang;

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// Production pages are prerendered (hydrate); the dev server starts empty (render).
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
