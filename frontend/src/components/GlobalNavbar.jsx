import { Link } from "react-router-dom";
import "../styles/globalNavbar.css";

export default function GlobalNavbar() {
  return (
    <nav className="global-navbar">
      <div className="navbar-left">🚀 Cosmic Chrono</div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Settings</Link>
      </div>
    </nav>
  );
}
