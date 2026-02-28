import { useNavigate } from "react-router-dom";

export default function DashboardNavbar({
  activeTab,
  setActiveTab,
}) {
  const navigate = useNavigate();

  return (
    <div className="dashboard-navbar">
      <div className="dashboard-navbar-left">🛰️ Dashboard Controls</div>

      <div className="dashboard-navbar-buttons">
        <button
          className={activeTab === "asteroids" ? "active" : ""}
          onClick={() => setActiveTab("asteroids")}
        >
          🪨 Asteroids
        </button>
        <button
          className={activeTab === "history" ? "active" : ""}
          onClick={() => setActiveTab("history")}
        >
          🕰 Space History
        </button>
        <button
          className={activeTab === "chatbot" ? "active" : ""}
          onClick={() => setActiveTab("chatbot")}
        >
          🤖 Chatbot
        </button>
        <button onClick={() => navigate("/contact")}>
          ⚙️ Settings
        </button>
        <button onClick={() => navigate("/")}>
          🏠 Back Home
        </button>
      </div>
    </div>
  );
}
