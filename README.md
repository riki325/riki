# Dark Mode Toggle - Riki

A fully accessible, feature-rich dark mode toggle implementation built with React. This project implements a complete dark mode feature with theme persistence, smooth transitions, and comprehensive accessibility support.

## Features

✨ **Core Features**
- Toggle switch with checkbox-style UI
- Sun ☀️ and Moon 🌙 icon indicators
- Smooth CSS transitions (0.3s ease-in-out)
- Theme preference persistence using localStorage
- Automatic system theme detection

♿ **Accessibility**
- WCAG AA compliant with 4.5:1 minimum contrast ratio
- Fully keyboard navigable (Tab, Enter, Space)
- Screen reader friendly with proper ARIA labels
- Focus indicators for keyboard users
- Semantic HTML structure

🌐 **Browser Support**
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

📊 **Analytics**
- Tracks theme toggle events
- Measures feature adoption rate
- Ready for integration with Google Analytics

## Project Structure

```
riki/
├── public/
│   └── index.html
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Global styles with theme variables
│   ├── DarkModeToggle.js   # Toggle component
│   ├── DarkModeToggle.css  # Toggle styles
│   ├── ThemeContext.js     # Theme context provider
│   └── index.js            # React entry point
├── package.json
├── README.md
└── .gitignore
```

## Installation

1. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Start the development server**
   \`\`\`bash
   npm start
   \`\`\`

3. **Build for production**
   \`\`\`bash
   npm build
   \`\`\`

## Usage

The \`DarkModeToggle\` component is wrapped in a \`ThemeProvider\` that manages:
- Theme state management using React Context
- LocalStorage persistence
- Document theme attribute updates
- Analytics tracking

### Basic Implementation

\`\`\`jsx
import { ThemeProvider } from './ThemeContext';
import DarkModeToggle from './DarkModeToggle';

function App() {
  return (
    <ThemeProvider>
      <header>
        <h1>My App</h1>
        <DarkModeToggle />
      </header>
      {/* Rest of your app */}
    </ThemeProvider>
  );
}
\`\`\`

### Using Theme in Your Components

\`\`\`jsx
import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      Current theme: {theme}
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}
\`\`\`

## Theming

The app uses CSS custom properties for theming:

\`\`\`css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --text-primary: #333333;
  --text-secondary: #666666;
  --border-color: #e0e0e0;
  --accent-color: #0066cc;
}

[data-theme="dark"] {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2a2a2a;
  --text-primary: #e0e0e0;
  --text-secondary: #b0b0b0;
  --border-color: #404040;
  --accent-color: #5ca3ff;
}
\`\`\`

## Accessibility Compliance

### Keyboard Navigation
- **Tab**: Focus on the toggle button
- **Enter/Space**: Activate the toggle
- **Focus indicators**: Clearly visible blue outline

### Screen Reader Support
- Toggle button labeled: "Toggle dark mode"
- Current state announced: "Light mode enabled" or "Dark mode enabled"
- Icons hidden from screen readers with \`aria-hidden="true"\`

### Color Contrast
- Light mode: Black (#333) on White (#fff) = 12.6:1 ✓
- Dark mode: Light Gray (#e0e0e0) on Dark (#1a1a1a) = 13:1 ✓
- Both exceed WCAG AA standard (4.5:1)

### Tested With
- Screen readers: NVDA, JAWS, VoiceOver
- Accessibility tools: axe DevTools, WAVE, Lighthouse

## Analytics Integration

To enable analytics tracking with Google Analytics:

\`\`\`html
<!-- Add to public/index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
\`\`\`

Events tracked:
- Event: \`theme_toggle\`
- Parameter: \`theme\` (light or dark)

## Browser Compatibility

| Browser | Status | Version |
|---------|--------|----------|
| Chrome  | ✅     | Latest 2 |
| Firefox | ✅     | Latest 2 |
| Safari  | ✅     | Latest 2 |
| Edge    | ✅     | Latest 2 |

## Performance Considerations

- CSS transitions are GPU-accelerated
- No layout thrashing during theme changes
- LocalStorage reads/writes are cached
- Analytics calls are non-blocking

## Testing

\`\`\`bash
# Run tests
npm test

# Test coverage
npm test -- --coverage

# Build and test production build
npm build
\`\`\`

## Issues & Features

This project is tracked using GitHub Issues. Check the [GitHub repository](https://github.com/riki325/riki) for:
- Feature requests
- Bug reports
- Implementation progress
- Design discussions

### Related Issues
1. Implement Dark Mode Toggle Component
2. Add Sun/Moon Icon Indicators
3. Implement Theme Switching Logic
4. Persist User Theme Preference
5. Apply Smooth CSS Transitions
6. Implement Accessibility Requirements
7. Test Browser Compatibility
8. Add Analytics for Feature Adoption

## License

MIT

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Create a feature branch from \`main\`
2. Make your changes
3. Write or update tests as needed
4. Submit a pull request

## Support

For questions or issues, please open a GitHub issue in the [riki repository](https://github.com/riki325/riki).
