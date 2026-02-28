import { FaVolumeMute, FaVolumeUp, FaInfoCircle, FaGlobeAmericas } from "react-icons/fa";
import { MdOutlineToggleOff, MdOutlineToggleOn } from "react-icons/md";
import { RiCalendarEventLine } from "react-icons/ri";
import { motion } from 'framer-motion';

export default function Navbar({
  isRealMode,
  setIsRealMode,
  soundEnabled,
  setSoundEnabled,
  viewMode,
  setViewMode,
  onShowImpactSimulator,
  onShowEducationalPanel,
  timeRange,
  setTimeRange,
  activeTab,
  setActiveTab,
}) {
  return (
    <nav className="navbar">
      <motion.div 
        className="logo-section"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <FaGlobeAmericas className="logo-icon" />
        <span className="logo-text">Cosmic Chrono</span>
      </motion.div>

      <div className="tab-section">
        <button 
          className={activeTab === "asteroids" ? "active-tab" : ""} 
          onClick={() => setActiveTab("asteroids")}
        >
          🌠 Asteroids
        </button>
        <button 
          className={activeTab === "history" ? "active-tab" : ""} 
          onClick={() => setActiveTab("history")}
        >
          🕰 History
        </button>
      </div>

      <div className="control-section">
        {["day", "week", "month"].map(range => (
          <motion.button 
            key={range} 
            className={timeRange === range ? "active-control" : ""} 
            onClick={() => setTimeRange(range)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {range === "day" ? "24h" : range === "week" ? "7d" : "30d"}
          </motion.button>
        ))}

        <motion.button 
          onClick={() => setViewMode(viewMode === "card" ? "list" : "card")} 
          title="Toggle View"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RiCalendarEventLine />
          {viewMode === "card" ? "List" : "Card"}
        </motion.button>

        <motion.button 
          onClick={onShowEducationalPanel} 
          title="Educational Info"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaInfoCircle />
        </motion.button>

        {!isRealMode && (
          <motion.button 
            onClick={onShowImpactSimulator} 
            title="Impact Simulator"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ⚠️ Impact
          </motion.button>
        )}

        <motion.button 
          onClick={() => setIsRealMode(!isRealMode)} 
          title="Toggle Real/Sim"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mode-toggle"
        >
          {isRealMode ? (
            <>
              <MdOutlineToggleOn className="toggle-icon real" />
              <span>Real</span>
            </>
          ) : (
            <>
              <MdOutlineToggleOff className="toggle-icon sim" />
              <span>Sim</span>
            </>
          )}
        </motion.button>

        <motion.button 
          onClick={() => setSoundEnabled(!soundEnabled)} 
          title="Toggle Sound"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {soundEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
        </motion.button>
      </div>
    </nav>
  );
}