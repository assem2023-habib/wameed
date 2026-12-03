import { renderToString } from "react-dom/server";

import App from "./App";
import { loadContent } from "./content/loadContent";
import type { Locale } from "./content/types";
import { resolveMeta, type ResolvedMeta } from "./routes/meta";

export interface RenderedRoute {
  html: string;
  meta: ResolvedMeta;
}

/** يصيّر مسارًا واحدًا إلى HTML كامل المحتوى للغة المطلوبة. */
export function renderRoute(path: string, locale: Locale): RenderedRoute {
  const content = loadContent(locale);
  const html = renderToString(<App locale={locale} path={path} />);

  return { html, meta: resolveMeta(content, path) };
}
