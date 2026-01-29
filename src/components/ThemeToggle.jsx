"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("copygen-theme");
    const isDark = saved === "dark";

    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;
    setDark(newDark);

    document.documentElement.classList.toggle("dark", newDark);
    localStorage.setItem("copygen-theme", newDark ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="h-10 w-10 rounded-full border flex items-center justify-center bg-white/80 border-black/20"
      title="Toggle theme"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
