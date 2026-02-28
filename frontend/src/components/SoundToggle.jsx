import { FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

export default function SoundToggle({ soundEnabled, setSoundEnabled }) {
  return (
    <button
      onClick={() => setSoundEnabled(!soundEnabled)}
      className={`sound-toggle ${soundEnabled ? 'enabled' : 'disabled'}`}
      title={soundEnabled ? "Mute Background Sound" : "Unmute Background Sound"}
      aria-label="Toggle Background Sound"
    >
      {soundEnabled ? (
        <FaVolumeUp className="icon" />
      ) : (
        <FaVolumeMute className="icon" />
      )}
    </button>
  );
}
