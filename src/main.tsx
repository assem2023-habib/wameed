import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import "@fontsource-variable/cairo";
import "@fontsource/archivo-black";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";

import "./index.css";
import App from "./App";
import { splitLocalePath } from "./routes/locale";

const { locale, path } = splitLocalePath(window.location.pathname);

document.documentElement.lang = locale;
document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
// الأنماط الأولية للحركات مشروطة بهذا الصنف، فيبقى المحتوى ظاهراً بلا جافاسكربت.
document.documentElement.classList.add("js");

const container = document.getElementById("root")!;
const tree = (
  <StrictMode>
    <App locale={locale} path={path} />
  </StrictMode>
);

// الصفحات المولّدة مسبقًا تُرطَّب؛ وغيرها (التطوير) تُنشأ من الصفر.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
