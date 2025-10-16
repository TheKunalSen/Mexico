import React from "react";
import { useTheme } from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";
import HomePage from "./Pages/HomePage";

export default function App() {
  const { theme, setTheme } = useTheme();

  return (
 <div className="min-h-screen flex items-center justify-center p-6 text-[var(--textcolor)] bg-[var(--bgcolor)] transition-colors">
  <HomePage />
</div>

  );
}
