import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="landing-container">
      
      {/* Moving Star Background */}
      <div className="landing-stars-bg"></div>

      {/* Main Content */}
      <h1 className="main-title">🚀 Welcome to Cosmic Chrono</h1>

      <p className="description">
        Explore the fascinating world of near-Earth asteroids, cosmic events, and space history.
        Experience real NASA data, interactive simulations, and more!
      </p>

      <Link to="/dashboard" className="get-started-btn">
        Get Started
      </Link>
    </div>
  );
}
