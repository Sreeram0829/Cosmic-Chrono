import { motion } from 'framer-motion';


export default function Notification({ message, type, onClose }) {
  const bgColor = {
    success: 'notification-success',
    error: 'notification-error',
    warning: 'notification-warning',
    info: 'notification-info'
  }[type] || 'notification-default';

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`notification-container ${bgColor}`}
    >
      <span>{message}</span>
      <button 
        onClick={onClose}
        className="notification-close"
      >
        ✕
      </button>
    </motion.div>
  );
}
