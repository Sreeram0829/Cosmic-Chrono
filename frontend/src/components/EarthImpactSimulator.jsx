import { motion, AnimatePresence } from 'framer-motion';


export default function EarthImpactSimulator({ asteroid, onClose, isRealData }) {
  const [impactEnergy, setImpactEnergy] = useState(0);
  const [craterSize, setCraterSize] = useState(0);
  const [magnitude, setMagnitude] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!asteroid) return;

    const diameter = asteroid.estimated_diameter?.meters?.estimated_diameter_max || 50;
    const velocity = asteroid.close_approach_data?.[0]?.relative_velocity?.kilometers_per_second || 17;
    const density = 3000; // kg/m³ (typical asteroid density)

    // Calculate impact energy (0.5 * m * v²)
    const volume = (4 / 3) * Math.PI * Math.pow(diameter / 2, 3);
    const mass = volume * density;
    const energy = 0.5 * mass * Math.pow(velocity * 1000, 2);
    const megatons = energy / 4.184e15; // Convert to megatons of TNT
    const richterMagnitude = 0.67 * Math.log10(megatons) + 4.0;
    const craterDiameter = diameter * 20; // Simple crater size estimation

    setImpactEnergy(megatons);
    setCraterSize(craterDiameter);
    setMagnitude(richterMagnitude);
    setShowResults(true);
  }, [asteroid]);

  const getImpactEffect = (megatons) => {
    if (megatons < 0.01) return "Local damage (small nuclear level)";
    if (megatons < 1) return "Regional destruction (city scale)";
    if (megatons < 10) return "Large regional impact";
    if (megatons < 100) return "Continental effects";
    return "Global catastrophic effects";
  };

  const getSeverityBadge = (megatons) => {
    if (megatons < 0.01) return <span className="badge green">Minor</span>;
    if (megatons < 1) return <span className="badge yellow">Moderate</span>;
    if (megatons < 10) return <span className="badge orange">Severe</span>;
    if (megatons < 100) return <span className="badge red">Extreme</span>;
    return <span className="badge pink pulse">Mass Extinction</span>;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="impact-modal-overlay"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="impact-modal"
        >
          <button className="close-btn" onClick={onClose}>✕</button>

          <div className="impact-header">
            <h2>🌍 Earth Impact Simulation</h2>
            <div className={`data-source ${isRealData ? 'real' : 'simulated'}`}>
              {isRealData ? 'Real Data' : 'Simulation'}
            </div>
          </div>

          {asteroid && (
            <div className="asteroid-info">
              <h3>{asteroid.name}</h3>
              <div className="info-grid">
                <div>
                  <span className="info-label">Diameter:</span>
                  <span className="info-value">
                    ~{Math.round(asteroid.estimated_diameter.meters.estimated_diameter_max)} meters
                  </span>
                </div>
                <div>
                  <span className="info-label">Velocity:</span>
                  <span className="info-value">
                    {Math.round(asteroid.close_approach_data[0].relative_velocity.kilometers_per_second)} km/s
                  </span>
                </div>
              </div>
            </div>
          )}

          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="results-container"
              >
                <div className="results-header">
                  <h3>Simulated Impact Results</h3>
                  {getSeverityBadge(impactEnergy)}
                </div>

                <div className="result-item">
                  <div className="result-label">Energy Released:</div>
                  <div className="result-value">
                    {impactEnergy.toFixed(2)} megatons of TNT
                    <div className="effect-description">
                      {getImpactEffect(impactEnergy)}
                    </div>
                  </div>
                </div>

                <div className="result-item">
                  <div className="result-label">Earthquake Magnitude:</div>
                  <div className="result-value">
                    {magnitude.toFixed(1)} Richter scale
                  </div>
                </div>

                <div className="result-item">
                  <div className="result-label">Estimated Crater Size:</div>
                  <div className="result-value">
                    {Math.round(craterSize / 1000)} km diameter
                  </div>
                </div>

                <div className="disclaimer">
                  ⚠️ Simplified educational simulation. Real impacts vary based on composition, angle, and location.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}