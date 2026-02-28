import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GlobalNavbar from "./components/GlobalNavbar";
import HomePage from "./pages/homePage";
import Dashboard from "./pages/dashboard";
import AboutPage from "./pages/AboutPage";
import SettingsPage from "./pages/SettingsPage";
import "./styles/navbar.css";
import "./styles/HomePage.css";
import "./styles/globalNavbar.css";
import './styles/dashboard.css'; 
import './styles/TimeLine.css'; 
import './styles/HeroCanvas.css'; 
import './styles/EducationalPanel.css';
import './styles/SpaceHistory.css';
import './styles/DatePicker.css'
import './styles/AsteroidCard.css'
import './styles/AsteroidList.css'
import './styles/AsteroidComparison.css'
import './styles/EarthImpactSimulator.css';
import './styles/HistoricalEvents.css';
import './styles/HistoryPage.css';
import './styles/LoadingSpinner.css';
import './styles/Notifications.css';
import './styles/SoundToggle.css';
import './styles/ModeToggle.css';
import './styles/SpaceChatbot.css';
import './styles/AsteroidTimeLine.css';
import './styles/AboutPage.css';
import  './styles/Settings.css';



export default function App() {
  return (
    <Router>
      <Routes>

        {/* Pages with GlobalNavbar */}
        <Route
          path="/"
          element={
            <>
              <GlobalNavbar />
              <HomePage />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <GlobalNavbar />
              <AboutPage />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <GlobalNavbar />
              <SettingsPage />
            </>
          }
        />

        {/* Dashboard with its own Navbar inside Dashboard.jsx */}
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </Router>
  );
}
