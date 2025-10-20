import React from "react";
import { useTheme } from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";
import HomePage from "./Pages/HomePage";
import { LangProvider } from "./context/LangContext";

export default function App() {
  const { theme, setTheme } = useTheme();

  return (
    <LangProvider>
    <div className=" transition-colors">
      <HomePage />
    </div>
    </LangProvider>

  );
}
