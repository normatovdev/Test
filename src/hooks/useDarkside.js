
import { useState, useEffect } from "react";

export function useDarkside() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = (checked) => {
    setIsDark(checked);
  };

  return { isDark, toggleTheme };
}
