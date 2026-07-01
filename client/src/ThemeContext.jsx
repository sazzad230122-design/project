import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") !== "light");

  useEffect(() => {
    if (darkMode) {
      document.body.style.background = "radial-gradient(circle at top right, #0f172a, #020617)";
      localStorage.setItem("theme", "dark");
    } else {
      document.body.style.background = "#f8fafc";
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}