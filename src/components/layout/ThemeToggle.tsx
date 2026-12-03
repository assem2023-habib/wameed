import { useEffect, useState } from "react";

import { Icon } from "../ui/Icon";

const STORAGE_KEY = "wameed-theme";

type Theme = "dark" | "light";

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function ThemeToggle({
  labels,
}: {
  labels: { light: string; dark: string };
}) {
  // يبدأ داكنًا ليتطابق HTML المولّد، ثم يقرأ الثيم المحفوظ بعد التركيب.
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = readTheme();
    if (stored !== "dark") setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* التخزين قد يكون معطّلًا، والثيم يبقى مطبّقًا لهذه الزيارة. */
    }
  }, [theme]);

  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={theme === "dark" ? labels.light : labels.dark}
      title={theme === "dark" ? labels.light : labels.dark}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/80 text-ink/80 transition-colors hover:border-accent/70 hover:text-accent"
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} className="h-[18px] w-[18px]" />
    </button>
  );
}
