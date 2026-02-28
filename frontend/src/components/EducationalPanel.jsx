import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaAsterisk, FaSatellite, FaShieldAlt } from 'react-icons/fa';
import { GiAsteroid, GiOrbital } from 'react-icons/gi';

export default function EducationalPanel({ onClose, currentAsteroid }) {
  const sections = [
    {
      title: "Asteroid Basics",
      icon: <GiAsteroid className="section-icon purple" />,
      content: (
        <div className="section-content">
          <p>Asteroids are rocky objects orbiting the Sun, smaller than planets but larger than meteoroids.</p>
          <div className="image-row">
            <div className="image-placeholder asteroid-types"></div>
            <ul>
              <li>C-type (carbonaceous) — Most common</li>
              <li>S-type (silicaceous) — 17% of asteroids</li>
              <li>M-type (metallic) — Rare and dense</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "NASA's Tracking System",
      icon: <FaSatellite className="section-icon blue" />,
      content: (
        <div className="section-content">
          <p>NASA's Planetary Defense Coordination Office monitors near-Earth objects using:</p>
          <div className="image-row">
            <div className="image-placeholder nasa-tracking"></div>
            <ul>
              <li>Ground-based telescopes</li>
              <li>Space-based infrared sensors</li>
              <li>Radar observations</li>
              <li>Automated detection algorithms</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Orbit Mechanics",
      icon: <GiOrbital className="section-icon green" />,
      content: (
        <div className="section-content">
          <p>Key orbital parameters that determine hazard potential:</p>
          <div className="image-row">
            <div className="image-placeholder orbit-diagram"></div>
            <ul>
              <li>Semi-major axis</li>
              <li>Eccentricity</li>
              <li>Inclination</li>
              <li>Close approach distance</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Impact Physics",
      icon: <FaShieldAlt className="section-icon red" />,
      content: (
        <div className="section-content">
          <p>Factors affecting impact consequences:</p>
          <div className="image-row">
            <div className="image-placeholder impact-crater"></div>
            <ul>
              <li>Size (diameter)</li>
              <li>Velocity (kinetic energy)</li>
              <li>Composition (density)</li>
              <li>Angle of entry</li>
            </ul>
          </div>
        </div>
      )
    }
  ];

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, y: 20 }}
        className="edu-panel-overlay"
      >
        <motion.div
          className="edu-panel"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <div className="edu-header">
            <h3><FaAsterisk /> Asteroid Education Center</h3>
            <button onClick={onClose} className="close-btn">
              <FaTimes />
            </button>
          </div>

          <div className="edu-content">
            {sections.map((section, idx) => (
              <motion.div 
                key={idx} 
                className="edu-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="section-title">
                  {section.icon}
                  {section.title}
                </div>
                {section.content}
              </motion.div>
            ))}

            {currentAsteroid && (
              <motion.div 
                className="current-asteroid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: sections.length * 0.1 }}
              >
                <h4><FaAsterisk /> Current Asteroid Info</h4>
                <ul>
                  <li><b>Name:</b> {currentAsteroid.name}</li>
                  <li><b>Diameter:</b> ~{Math.round(currentAsteroid.estimated_diameter?.meters?.estimated_diameter_max || 0)} meters</li>
                  <li><b>Speed:</b> {Math.round(currentAsteroid.close_approach_data?.[0]?.relative_velocity?.kilometers_per_second || 0)} km/s</li>
                  <li><b>Miss Distance:</b> {Math.round(currentAsteroid.close_approach_data?.[0]?.miss_distance?.lunar || 0)} lunar distances</li>
                </ul>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}