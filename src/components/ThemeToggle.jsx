import React from "react";

export default function ThemeToggle({ theme, setTheme }) {
  const toggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={theme === "dark"}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
      title="Toggle theme"
    >
      {/* simple icons using emoji for no-deps */}
      <span className="text-xl">{theme === "dark" ? "🌙" : "☀️"}</span>
      <span className="hidden sm:inline">
        {theme === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  );
}
