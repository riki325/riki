import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import './DarkModeToggle.css';

const DarkModeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="dark-mode-toggle-container">
      <button
        className="dark-mode-toggle"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        title="Toggle Dark Mode"
      >
        <span className="toggle-icon light-icon" aria-hidden="true">
          ☀️
        </span>
        <span className="toggle-checkbox">
          <span className="toggle-slider" />
        </span>
        <span className="toggle-icon dark-icon" aria-hidden="true">
          🌙
        </span>
      </button>
      <span className="screen-reader-text">
        {theme === 'light' ? 'Light mode enabled' : 'Dark mode enabled'}
      </span>
    </div>
  );
};

export default DarkModeToggle;
