export default function AboutPage() {
  return (
    <div className="about-page-wrapper">
      <div className="about-stars-bg"></div>

      <div className="about-page-container">
        <h2 className="about-title">🚀 About Cosmic Chrono</h2>

        <p className="about-description">
          Cosmic Chrono is an interactive space-themed web application designed to visualize real-time asteroid data 
          from NASA's NeoWs API, educate users about space phenomena, and simulate potential asteroid impacts. 
          It also highlights historic cosmic events that occurred <b>"on this day"</b> in space history.
        </p>

        <p className="about-description">
          This project is built using <b>React</b> for the frontend, <b>NASA's APIs</b> for live asteroid data, and multiple 
          educational features to enhance awareness of near-Earth objects and the fascinating history of space exploration.
        </p>

        {/* Asteroid Types */}
        <div className="about-section">
          <h3>🪨 Asteroid Types</h3>
          <p>
            Asteroids are rocky remnants from the early solar system. They vary based on composition:
          </p>
          <ul>
            <li><b>C-type (Carbonaceous)</b> – Dark, carbon-rich, most common</li>
            <li><b>S-type (Silicaceous)</b> – Stony asteroids, 17% of known asteroids</li>
            <li><b>M-type (Metallic)</b> – Rare, high in nickel and iron</li>
          </ul>
        </div>

        {/* NASA's Tracking */}
        <div className="about-section">
          <h3>🛰 NASA's Tracking System</h3>
          <p>
            NASA's Planetary Defense Coordination Office constantly monitors near-Earth objects using:
          </p>
          <ul>
            <li>Ground-based telescopes and radar</li>
            <li>Infrared sensors in space</li>
            <li>Automated algorithms to track hazardous objects</li>
          </ul>
        </div>

        {/* Historic Events */}
        <div className="about-section">
          <h3>☄️ Famous Asteroid Events</h3>
          <p>
            Throughout history, asteroids have impacted Earth, reminding us of cosmic risks:
          </p>
          <ul>
            <li><b>Tunguska Event (1908)</b> – Mysterious explosion over Siberia, flattening 2,000 km² of forest</li>
            <li><b>Chelyabinsk Meteor (2013)</b> – Airburst over Russia injured 1,500 people</li>
            <li>Historic cosmic events displayed in our app's timeline feature</li>
          </ul>
        </div>

        {/* Space Missions */}
        <div className="about-section">
          <h3>🚀 Pioneering Space Missions</h3>
          <p>
            Humanity is actively studying asteroids for both defense and scientific discovery:
          </p>
          <ul>
            <li><b>OSIRIS-REx</b> – NASA mission that collected samples from asteroid Bennu</li>
            <li><b>DART Mission</b> – First attempt to redirect an asteroid by crashing into Dimorphos</li>
            <li><b>Hayabusa2</b> – Japanese mission returned samples from asteroid Ryugu</li>
          </ul>
        </div>

        {/* Fun Facts */}
        <div className="about-section">
          <h3>🌌 Fun Facts & The Future</h3>
          <ul>
            <li>Asteroid mining could unlock access to precious metals and water in space</li>
            <li>Near-Earth asteroids are targets for future deep space missions</li>
            <li>Space tourism may one day include asteroid flybys</li>
            <li>Cosmic Chrono keeps you updated on real asteroid activity, history, and space education</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
