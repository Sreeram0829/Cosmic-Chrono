import { motion } from "framer-motion";
import { formatDistanceToMoon } from "../utils/formatDistance";

const AsteroidCard = ({ asteroid, onSelect, isSelected, mode }) => {
  const {
    name,
    is_potentially_hazardous_asteroid,
    close_approach_data,
    estimated_diameter,
  } = asteroid;

  const approach = close_approach_data[0];
  const date = new Date(approach.close_approach_date_full || approach.close_approach_date).toLocaleString();
  const velocity = parseFloat(approach.relative_velocity.kilometers_per_hour).toFixed(2);
  const distanceKm = parseFloat(approach.miss_distance.kilometers).toFixed(0);
  const distanceLunar = parseFloat(approach.miss_distance.lunar).toFixed(2);
  const diameterMin = estimated_diameter.meters.estimated_diameter_min.toFixed(2);
  const diameterMax = estimated_diameter.meters.estimated_diameter_max.toFixed(2);

  return (
    <motion.div
      className={`asteroid-card ${isSelected ? "selected" : ""}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      onClick={onSelect}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      title="Click to select for comparison"
    >
      <div className="card-header">
        <h2 className="asteroid-name">{name}</h2>
        <span className={`hazard-badge ${is_potentially_hazardous_asteroid ? "hazardous" : "safe"}`}>
          {is_potentially_hazardous_asteroid ? "⚠ Hazardous" : "✔ Safe"}
        </span>
      </div>

      <ul className="asteroid-details">
        <li>
          <span className="detail-label">📅 Approach Date:</span>
          <span className="detail-value">{date}</span>
        </li>
        <li>
          <span className="detail-label">📏 Diameter:</span>
          <span className="detail-value">{diameterMin}m – {diameterMax}m</span>
        </li>
        <li>
          <span className="detail-label">🌌 Miss Distance:</span>
          <span className="detail-value">{formatDistanceToMoon(distanceKm)} ({distanceLunar} LD)</span>
        </li>
        <li>
          <span className="detail-label">🚀 Velocity:</span>
          <span className="detail-value">{velocity} km/h</span>
        </li>
        <li>
          <span className="detail-label">🔭 Mode:</span>
          <span className="detail-value">{mode === "real" ? "Real NASA Data" : "Simulation"}</span>
        </li>
      </ul>

      <div className="card-footer">
        💡 Educational data sourced from NASA NeoWS API.
      </div>
    </motion.div>
  );
};

export default AsteroidCard;
