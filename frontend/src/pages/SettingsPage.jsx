import { useContext, useState, useEffect } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function SettingsPage() {
  const { settings, setSettings } = useContext(SettingsContext);

  const [localSound, setLocalSound] = useState(settings.soundEnabled);
  const [localMode, setLocalMode] = useState(settings.displayMode);
  const [localTheme, setLocalTheme] = useState(settings.darkMode ? "dark" : "light");
  const [local3D, setLocal3D] = useState(settings.effects3D);

  useEffect(() => {
    setLocalSound(settings.soundEnabled);
    setLocalMode(settings.displayMode);
    setLocalTheme(settings.darkMode ? "dark" : "light");
    setLocal3D(settings.effects3D);
  }, [settings]);

  const handleSave = () => {
    setSettings({
      soundEnabled: localSound,
      displayMode: localMode,
      darkMode: localTheme === "dark",
      effects3D: local3D,
    });
    alert("Settings saved successfully! 🚀");
  };

  const handleReset = () => {
    setLocalSound(true);
    setLocalMode("real");
    setLocalTheme("dark");
    setLocal3D(true);
  };

  return (
    <div className="settings-wrapper">
      <div className="settings-stars-bg"></div>

      <div className="settings-container">
        <div className="settings-panel">
          <h2 className="settings-title">⚙️ Cosmic Chrono Settings</h2>

          <div className="settings-option">
            <label>🔊 Sound</label>
            <button
              className="settings-toggle"
              onClick={() => setLocalSound(!localSound)}
            >
              {localSound ? "On" : "Off"}
            </button>
          </div>

          <div className="settings-option">
            <label>🌐 Data Mode</label>
            <button
              className="settings-toggle"
              onClick={() =>
                setLocalMode(localMode === "real" ? "danger" : "real")
              }
            >
              {localMode === "real" ? "Real Mode" : "Danger Mode"}
            </button>
          </div>

          <div className="settings-option">
            <label>🎨 Theme</label>
            <select
              className="settings-select"
              value={localTheme}
              onChange={(e) => setLocalTheme(e.target.value)}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div className="settings-option">
            <label>🌌 3D Effects</label>
            <button
              className="settings-toggle"
              onClick={() => setLocal3D(!local3D)}
            >
              {local3D ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="settings-buttons">
            <button className="save-btn" onClick={handleSave}>
              💾 Save
            </button>
            <button className="reset-btn" onClick={handleReset}>
              ♻️ Reset
            </button>
          </div>

          <div className="settings-footer">
            <p>Changes apply globally and are saved to your browser. 🌌</p>
          </div>
        </div>
      </div>
    </div>
  );
}
