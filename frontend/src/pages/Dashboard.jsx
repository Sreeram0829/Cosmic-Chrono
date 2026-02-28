import { useState, useContext, useEffect } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import HeroCanvas from "../components/HeroCanvas";
import useAsteroidData from "../hooks/useAsteroidData";
import AsteroidCard from "../components/AsteroidCard";
import SpaceHistory from "../components/SpaceHistory";
import Chatbot from "../components/Chatbot";
import { SettingsContext } from "../context/SettingsContext";

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [fetchDate, setFetchDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("asteroids");

  const { settings } = useContext(SettingsContext);
  const { asteroid, asteroids, loading, error } = useAsteroidData(
    fetchDate,
    settings.displayMode === "real"
  );

  useEffect(() => {
    document.body.style.background = settings.darkMode
      ? "linear-gradient(to bottom, #0b0c2a, #1a1440)"
      : "#f0f0f0";

    return () => {
      document.body.style.background = "";
    };
  }, [settings.darkMode]);

  return (
    <div className="dashboard-wrapper">
      {settings.effects3D && <div className="stars-bg"></div>}
      {settings.soundEnabled && <audio src="/space-ambient.mp3" autoPlay loop />}

      <DashboardNavbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="dashboard-datetime-controls">
        <input
          type="date"
          value={selectedDate.toISOString().split("T")[0]}
          onChange={(e) => setSelectedDate(new Date(e.target.value))}
          className="date-input-navbar"
        />
        <button onClick={() => setFetchDate(selectedDate)}>🚀 Fetch Data</button>
      </div>

      <div className="dashboard-container">
        <section className="dashboard-hero">
          <h1>🚀 Cosmic Chrono Dashboard</h1>
          <p>
            {settings.displayMode === "real"
              ? "Explore real NASA asteroid data."
              : settings.displayMode === "danger"
              ? "⚠ Danger Mode: Hypothetical high-risk scenarios."
              : "Simulation Mode: Educational asteroid exploration."}
          </p>

          <div className="info-badges">
            <span>📅 {fetchDate.toLocaleDateString()}</span>
            <span>🌠 Asteroids: {asteroids.length}</span>
            <span>
              {settings.displayMode === "real"
                ? "🔍 Real Data"
                : settings.displayMode === "danger"
                ? "⚠ Danger Mode"
                : "🛰 Simulation"}
            </span>
          </div>
        </section>

        {settings.effects3D && <HeroCanvas />}

        {activeTab === "asteroids" && (
          <div className="dashboard-placeholder">
            {loading ? (
              <p>Loading asteroid data...</p>
            ) : error ? (
              <p>{error}</p>
            ) : asteroids.length > 0 ? (
              <div className="asteroid-grid">
                {asteroids.map((a) => (
                  <AsteroidCard
                    key={a.id}
                    asteroid={a}
                    isSelected={asteroid?.id === a.id}
                    onSelect={() => console.log("Select logic here")}
                    mode={settings.displayMode}
                  />
                ))}
              </div>
            ) : (
              <p>No asteroids for this date.</p>
            )}
          </div>
        )}

        {activeTab === "history" && <SpaceHistory selectedDate={fetchDate} />}
        {activeTab === "chatbot" && (
          <div className="dashboard-placeholder">
            <Chatbot />
          </div>
        )}

        <footer className="dashboard-footer">
          <p>🌌 Data provided by NASA NeoWS API. Sizes estimated ±30%.</p>
          {settings.displayMode === "danger" && (
            <p className="danger-msg">⚠ Danger Mode for educational purposes only.</p>
          )}
        </footer>
      </div>
    </div>
  );
}
