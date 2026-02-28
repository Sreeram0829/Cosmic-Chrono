import './styles/HistoricalEvents.css';
import { motion } from 'framer-motion';
import { FaSpaceShuttle, FaSatellite, FaHistory } from 'react-icons/fa';

export default function HistoricalEvents({ events, selectedDate }) {
  if (events.length === 0) {
    return (
      <div className="history-empty">
        <FaHistory className="history-icon" />
        <h3 className="history-title">No Space Events Found</h3>
        <p className="history-subtitle">
          No significant space events recorded for {selectedDate.toLocaleDateString()}
        </p>
      </div>
    );
  }

  return (
    <div className="history-wrapper">
      <h2 className="history-heading">
        <FaSpaceShuttle /> Space History on {selectedDate.toLocaleDateString()}
      </h2>
      
      <div className="history-grid">
        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="history-card"
          >
            <div className="history-card-content">
              <div className="history-icon-wrapper">
                <FaSatellite className="history-satellite-icon" />
              </div>
              <div>
                <h3 className="history-event-title">{event.year}: {event.text}</h3>
                {event.links && event.links.length > 0 && (
                  <a
                    href={event.links[0].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="history-link"
                  >
                    Learn more →
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
