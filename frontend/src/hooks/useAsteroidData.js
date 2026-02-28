import { useEffect, useState } from 'react';
import axios from 'axios';

const API_KEY = 'XbYDPdnthjjm1MROmuaVazDaZuKRMOY99AO1qNXS';

const useAsteroidData = (selectedDate, isRealMode = true, triggerFetch) => {
  const [asteroid, setAsteroid] = useState(null);
  const [asteroids, setAsteroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAsteroidData = async () => {
      setLoading(true);
      setError('');

      try {
        const formattedDate = selectedDate.toISOString().split('T')[0];

        if (isRealMode) {
          const response = await axios.get(
            `https://api.nasa.gov/neo/rest/v1/feed?start_date=${formattedDate}&end_date=${formattedDate}&api_key=${API_KEY}`
          );

          const data = response?.data?.near_earth_objects?.[formattedDate] || [];
          setAsteroids(data);
          setAsteroid(data[0] || null);

          if (data.length === 0) {
            setError('No asteroids found for this date.');
          }
        } else {
          const simulatedData = generateSimulatedAsteroids(formattedDate);
          setAsteroids(simulatedData);
          setAsteroid(simulatedData[0] || null);

          if (simulatedData.length === 0) {
            setError('No simulated asteroids generated.');
          }
        }
      } catch (err) {
        setError('Failed to fetch asteroid data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAsteroidData();
  }, [selectedDate, isRealMode, triggerFetch]);

  const generateSimulatedAsteroids = (date) => {
    const count = 3 + Math.floor(Math.random() * 4);
    return Array.from({ length: count }, (_, i) => ({
      id: `sim-${date}-${i}`,
      name: `Simulated Asteroid ${i + 1}`,
      is_potentially_hazardous_asteroid: true,
      estimated_diameter: {
        meters: {
          estimated_diameter_min: 50 + Math.random() * 450,
          estimated_diameter_max: 100 + Math.random() * 900
        }
      },
      close_approach_data: [{
        relative_velocity: {
          kilometers_per_second: (10 + Math.random() * 20).toFixed(2)
        },
        miss_distance: {
          lunar: (0.1 + Math.random() * 2).toFixed(2)
        },
        close_approach_date: date
      }]
    }));
  };

  return { asteroid, asteroids, loading, error };
};

export default useAsteroidData;
