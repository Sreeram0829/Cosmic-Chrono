import { MdOutlineToggleOn, MdOutlineToggleOff } from 'react-icons/md';

export default function ModeToggle({ isRealMode, setIsRealMode }) {
  return (
    <button
      onClick={() => setIsRealMode(!isRealMode)}
      className={`mode-toggle-btn ${isRealMode ? 'real' : 'danger'}`}
      title={isRealMode ? "Switch to Danger Simulation Mode" : "Switch to Real NASA Data Mode"}
      aria-label="Toggle Data Mode"
    >
      {isRealMode ? (
        <>
          <MdOutlineToggleOn className="toggle-icon real-icon" />
          Real Mode
        </>
      ) : (
        <>
          <MdOutlineToggleOff className="toggle-icon danger-icon" />
          Danger Mode
        </>
      )}
    </button>
  );
}
