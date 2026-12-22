// Static code only. Run before the body is parsed, independently of hydration.
export const preferenceScript = `// Apply only recognized values before hydration. CSS handles the system defaults.
try {
  const theme = localStorage.getItem('paper-theme');
  if (theme === 'dark' || theme === 'light')
    document.documentElement.dataset.theme = theme;
  if (localStorage.getItem('paper-motion') === 'off')
    document.documentElement.dataset.motion = 'off';
} catch {
  // Storage is optional.
}`;
