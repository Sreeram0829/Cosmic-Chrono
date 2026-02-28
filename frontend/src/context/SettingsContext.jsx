import { createContext, useState, useEffect } from "react";

export const SettingsContext = createContext();

export default function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    soundEnabled: true,
    displayMode: "real", // "real", "danger", "simulation"
    darkMode: true,
    effects3D: true,
  });

  useEffect(() => {
    const savedSettings = localStorage.getItem("cosmic-settings");
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch {
        console.warn("Invalid saved settings, using defaults.");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cosmic-settings", JSON.stringify(settings));
  }, [settings]);

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}
