import { useEffect, useState } from "react";

const STORAGE_KEY = "horse-api-theme";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved == "dark") return saved;
  } catch {}
  const prefersLight = window.matchMedia(
    "(prefers-color-scheme: light)",
  ).matches;
  return prefersLight ? "light" : "dark";
}

export default function useTheme() {
  const [theme, setTherme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTherme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }

  return { theme, toggleTheme };
}
