import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import { format } from 'date-fns';

export default function AsteroidTimeline({ asteroids, selectedDate, onSelectAsteroid }) {

  const timelineData = useMemo(() => {
    if (!asteroids || asteroids.length === 0) return [];
    return asteroids.map(asteroid => {
      const approach = asteroid.close_approach_data[0];
      return {
        id: asteroid.id,
        name: asteroid.name,
        date: new Date(approach.close_approach_date),
        distance: parseFloat(approach.miss_distance.lunar),
        diameter: asteroid.estimated_diameter.meters.estimated_diameter_max,
        hazardous: asteroid.is_potentially_hazardous_asteroid
      };
    }).sort((a, b) => a.date - b.date);
  }, [asteroids]);

  const minDate = useMemo(() => timelineData.length ? new Date(Math.min(...timelineData.map(d => d.date))) : selectedDate, [timelineData, selectedDate]);
  const maxDate = useMemo(() => timelineData.length ? new Date(Math.max(...timelineData.map(d => d.date))) : selectedDate, [timelineData, selectedDate]);

  const xScale = scaleLinear().domain([minDate, maxDate]).range([0, 100]);
  const distanceScale = scaleLinear().domain([0, Math.max(...timelineData.map(d => d.distance))]).range([8, 2]);
  const sizeScale = scaleLinear().domain([0, Math.max(...timelineData.map(d => d.diameter))]).range([0.5, 1.5]);

  if (timelineData.length === 0) return null;

  return (
    <div className="timeline-container">
      <h3 className="timeline-title">
        Approach Timeline ({format(minDate, 'MMM d')} - {format(maxDate, 'MMM d')})
      </h3>

      <div className="timeline-track">
        
        <div className="timeline-axis"></div>

        <div 
          className="current-date-marker"
          style={{ left: `${xScale(selectedDate)}%` }}
        >
          <div className="current-date-label">{format(selectedDate, 'MMM d')}</div>
        </div>

        {timelineData.map((asteroid, index) => {
          const leftPercent = xScale(asteroid.date);
          const isHazard = asteroid.hazardous;
          const pulseSize = distanceScale(asteroid.distance);
          const markerSize = sizeScale(asteroid.diameter);

          return (
            <div
              key={asteroid.id}
              className="asteroid-marker"
              style={{
                left: `${leftPercent}%`,
                marginTop: `${index % 2 === 0 ? -14 : 14}px`
              }}
              onClick={() => onSelectAsteroid(asteroid)}
              title={`${asteroid.name}\nDate: ${format(asteroid.date, 'MMM d, yyyy')}\nSize: ~${Math.round(asteroid.diameter)}m\nDistance: ${asteroid.distance.toFixed(1)} LD`}
            >
              <div className="marker-inner">

                {isHazard && (
                  <span className="badge">⚠</span>
                )}

                <div
                  className={`main-dot ${isHazard ? 'bg-red' : 'bg-blue'}`}
                  style={{
                    width: `${markerSize}rem`,
                    height: `${markerSize}rem`
                  }}
                ></div>

                <div 
                  className={`pulse-ring ${isHazard ? 'bg-red' : 'bg-blue'}`}
                  style={{
                    width: `${pulseSize}rem`,
                    height: `${pulseSize}rem`
                  }}
                ></div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
