import { motion } from 'framer-motion';


export default function AsteroidComparison({ asteroids, onRemove }) {
  const comparisonFields = [
    { label: 'Name', key: 'name' },
    { label: 'Diameter (m)', key: 'estimated_diameter.meters.estimated_diameter_max' },
    { label: 'Velocity (km/s)', key: 'close_approach_data.0.relative_velocity.kilometers_per_second' },
    { label: 'Miss Distance (LD)', key: 'close_approach_data.0.miss_distance.lunar' },
    { label: 'Hazardous', key: 'is_potentially_hazardous_asteroid' }
  ];

  const getValue = (asteroid, path) => {
    return path.split('.').reduce((obj, key) => {
      if (key === '0') return obj[key] || obj;
      return obj ? obj[key] : null;
    }, asteroid);
  };

  return (
    <motion.div 
      className="comparison-container"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="comparison-title">Asteroid Comparison</h2>
      
      <div className="comparison-scroll">
        <table className="comparison-table">
          <thead>
            <tr>
              <th className="property-column">Property</th>
              {asteroids.map((asteroid, i) => (
                <th key={i} className="asteroid-column">
                  <div className="asteroid-header">
                    {asteroid.name}
                    <button 
                      onClick={() => onRemove(asteroid.id)}
                      className="remove-btn"
                    >
                      ✕
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonFields.map((field, i) => (
              <tr key={i}>
                <td className="property-label">{field.label}</td>
                {asteroids.map((asteroid, j) => {
                  const value = getValue(asteroid, field.key);
                  return (
                    <td key={j} className={typeof value === 'boolean' && value ? 'hazardous-cell' : ''}>
                      {typeof value === 'boolean' 
                        ? value ? '⚠️ Yes' : '✅ No'
                        : typeof value === 'number'
                        ? Math.round(value)
                        : value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}