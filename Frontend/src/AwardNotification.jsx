import React, { useEffect, useState } from 'react';
import './AwardNotification.css';

const AwardNotification = ({ message }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="award-notification">
      <div className="award-content">
        <span className="award-icon">🏆</span>
        <span className="award-message">{message}</span>
        <span className="award-confetti">✨</span>
      </div>
    </div>
  );
};

export default AwardNotification;