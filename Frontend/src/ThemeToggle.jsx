import React from 'react';
import { useTheme } from './ThemeContext.jsx';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme, awardCount } = useTheme();

  return (
    <button 
      className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
      onClick={toggleTheme}
      title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode (${awardCount} switches)`}
    >
      <div className="theme-toggle-icons">
        <span className="theme-icon">
          {isDarkMode ? '🌙' : '☀️'}
        </span>
        <span className="theme-badge">{awardCount}</span>
      </div>
    </button>
  );
};

export default ThemeToggle;