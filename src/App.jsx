import React from "react";
import { useTheme } from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";
import HomePage from "./Pages/HomePage";

export default function App() {
  const { theme, setTheme } = useTheme();

  return (
 <div className=" transition-colors">
  <HomePage />
</div>

  );
}
