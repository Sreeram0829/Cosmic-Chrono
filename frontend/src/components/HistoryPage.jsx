import { useState } from 'react';
import { FaSearch, FaFilter, FaBookOpen } from 'react-icons/fa';
import SpaceHistory from './SpaceHistory';

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showFilters, setShowFilters] = useState(false);

  const handleDateChange = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <div className="history-title-group">
          <FaBookOpen className="history-icon" />
          <h1 className="history-title">Space History Archive</h1>
        </div>
        
        <div className="history-date-controls">
          <button onClick={() => handleDateChange(-1)} className="history-btn">
            ← Previous Day
          </button>
          <button onClick={() => setSelectedDate(new Date())} className="history-btn-today">
            Today
          </button>
          <button onClick={() => handleDateChange(1)} className="history-btn">
            Next Day →
          </button>
        </div>
      </div>

      <div className="history-filters-section">
        <div className="history-search-row">
          <div className="history-search-wrapper">
            <div className="history-search-icon">
              <FaSearch />
            </div>
            <input
              type="text"
              placeholder="Search space events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="history-search-input"
            />
          </div>
          
          <button onClick={() => setShowFilters(!showFilters)} className="history-filter-btn">
            <FaFilter /> Filters
          </button>
        </div>

        {showFilters && (
          <div className="history-filter-panel">
            <div className="history-filter-grid">
              <div>
                <label className="history-filter-label">Year Range</label>
                <input
                  type="number"
                  placeholder="Filter by year"
                  value={filterYear}
                  onChange={(e) => setFilterYear(e.target.value)}
                  className="history-filter-input"
                />
              </div>
              {/* More filters possible */}
            </div>
          </div>
        )}
      </div>

      <div className="history-date-banner">
        <div className="history-date-text">
          Showing events for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </div>
      </div>

      <SpaceHistory date={selectedDate} />
    </div>
  );
}
