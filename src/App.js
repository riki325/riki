import React from 'react';
import { ThemeProvider } from './ThemeContext';
import DarkModeToggle from './DarkModeToggle';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1>Dark Mode Toggle Demo</h1>
            <DarkModeToggle />
          </div>
        </header>

        <main className="app-main">
          <section className="feature-section">
            <h2>Welcome to the Dark Mode Toggle Feature</h2>
            <p>
              This application demonstrates a fully accessible dark mode toggle with
              theme persistence and smooth transitions.
            </p>
          </section>

          <section className="feature-section">
            <h3>Features</h3>
            <ul>
              <li>✨ Toggle switch with visual feedback</li>
              <li>🎨 Smooth CSS transitions (0.3s ease-in-out)</li>
              <li>💾 Theme preference persistence using localStorage</li>
              <li>♿ Full WCAG AA accessibility support</li>
              <li>🌙 Sun and Moon icon indicators</li>
              <li>📊 Analytics tracking for feature adoption</li>
              <li>🌐 Browser compatibility (Chrome, Firefox, Safari, Edge)</li>
            </ul>
          </section>

          <section className="feature-section">
            <h3>How to Use</h3>
            <ol>
              <li>Click the toggle button in the top-right corner</li>
              <li>Watch the smooth theme transition</li>
              <li>Your preference will be saved automatically</li>
              <li>Refresh the page - your theme preference persists!</li>
            </ol>
          </section>

          <section className="feature-section">
            <h3>Accessibility</h3>
            <p>
              This toggle is fully keyboard accessible. Use <kbd>Tab</kbd> to focus and
              <kbd>Enter</kbd> or <kbd>Space</kbd> to toggle the theme. Screen readers
              will announce the current state.
            </p>
            <p>
              <strong>Contrast Ratios:</strong> All text and background colors meet or
              exceed WCAG AA standards with a minimum contrast ratio of 4.5:1.
            </p>
          </section>

          <section className="color-palette">
            <h3>Color Palette</h3>
            <div className="colors-grid">
              <div className="color-item">
                <div className="color-sample background"></div>
                <span>Background</span>
              </div>
              <div className="color-item">
                <div className="color-sample text"></div>
                <span>Text</span>
              </div>
              <div className="color-item">
                <div className="color-sample accent"></div>
                <span>Accent</span>
              </div>
            </div>
          </section>
        </main>

        <footer className="app-footer">
          <p>&copy; 2024 Dark Mode Toggle Feature. All rights reserved.</p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
