/**
 * Full Dynamic Theme Service for 10 VS Code iconic IDE themes with real-time UI repaint.
 */

const THEME_KEY = 'prompt_matrix_selected_theme';

export const VSCODE_THEMES = {
  // 5 DARK VS CODE IDE THEMES
  'atom-one-dark': {
    id: 'atom-one-dark',
    name: 'Atom One Dark (Default)',
    type: 'dark',
    bg: '#282c34',
    panel: '#21252b',
    card: '#1e2227',
    border: '#353b45',
    text: '#abb2bf',
    muted: '#5c6370',
    accent: '#107C10',
    brightAccent: '#00D757'
  },
  'dracula': {
    id: 'dracula',
    name: 'Dracula Official',
    type: 'dark',
    bg: '#282a36',
    panel: '#21222c',
    card: '#44475a',
    border: '#6272a4',
    text: '#f8f8f2',
    muted: '#6272a4',
    accent: '#bd93f9',
    brightAccent: '#ff79c6'
  },
  'monokai-pro': {
    id: 'monokai-pro',
    name: 'Monokai Pro',
    type: 'dark',
    bg: '#2d2a2e',
    panel: '#221f22',
    card: '#3a363b',
    border: '#49454c',
    text: '#fcfcfa',
    muted: '#727072',
    accent: '#ffd866',
    brightAccent: '#ff6188'
  },
  'github-dark': {
    id: 'github-dark',
    name: 'GitHub Dark Default',
    type: 'dark',
    bg: '#0d1117',
    panel: '#161b22',
    card: '#21262d',
    border: '#30363d',
    text: '#c9d1d9',
    muted: '#8b949e',
    accent: '#238636',
    brightAccent: '#2ea043'
  },
  'tokyo-night': {
    id: 'tokyo-night',
    name: 'Tokyo Night',
    type: 'dark',
    bg: '#1a1b26',
    panel: '#16161e',
    card: '#24283b',
    border: '#414868',
    text: '#c0caf5',
    muted: '#565f89',
    accent: '#7aa2f7',
    brightAccent: '#bb9af7'
  },

  // 5 LIGHT VS CODE IDE THEMES
  'github-light': {
    id: 'github-light',
    name: 'GitHub Light (Default)',
    type: 'light',
    bg: '#ffffff',
    panel: '#f6f8fa',
    card: '#ffffff',
    border: '#d0d7de',
    text: '#24292f',
    muted: '#57606a',
    accent: '#107C10', // Xbox Green details for default GitHub Light
    brightAccent: '#00D757'
  },
  'atom-one-light': {
    id: 'atom-one-light',
    name: 'Atom One Light',
    type: 'light',
    bg: '#fafafa',
    panel: '#f0f0f0',
    card: '#ffffff',
    border: '#e1e4e8',
    text: '#383a42',
    muted: '#a0a1a7',
    accent: '#4078f2',
    brightAccent: '#528bff'
  },
  'solarized-light': {
    id: 'solarized-light',
    name: 'Solarized Light',
    type: 'light',
    bg: '#fdf6e3',
    panel: '#eee8d5',
    card: '#fdf6e3',
    border: '#d33682',
    text: '#657b83',
    muted: '#93a1a1',
    accent: '#268bd2',
    brightAccent: '#2aa198'
  },
  'nord-light': {
    id: 'nord-light',
    name: 'Nord Light (Snow Storm)',
    type: 'light',
    bg: '#eceff4',
    panel: '#e5e9f0',
    card: '#ffffff',
    border: '#d8dee9',
    text: '#2e3440',
    muted: '#4c566a',
    accent: '#5e81ac',
    brightAccent: '#81a1c1'
  },
  'catppuccin-latte': {
    id: 'catppuccin-latte',
    name: 'Catppuccin Latte',
    type: 'light',
    bg: '#eff1f5',
    panel: '#e6e9ef',
    card: '#ffffff',
    border: '#ccd0da',
    text: '#4c4f69',
    muted: '#9ca0b0',
    accent: '#8839ef',
    brightAccent: '#1e66f5'
  }
};

export const ThemeService = {
  getThemeMode: () => {
    return localStorage.getItem(THEME_KEY) || 'atom-one-dark';
  },

  setThemeMode: (themeId) => {
    localStorage.setItem(THEME_KEY, themeId);
    ThemeService.applyTheme(themeId);
  },

  applyTheme: (themeId) => {
    const root = document.documentElement;

    let targetThemeId = themeId;
    if (themeId === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      targetThemeId = prefersDark ? 'atom-one-dark' : 'github-light';
    }

    const theme = VSCODE_THEMES[targetThemeId] || VSCODE_THEMES['atom-one-dark'];

    if (theme.type === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Set CSS Custom Properties for immediate 100% UI repaint
    root.style.setProperty('--app-bg', theme.bg);
    root.style.setProperty('--app-panel', theme.panel);
    root.style.setProperty('--app-card', theme.card);
    root.style.setProperty('--app-border', theme.border);
    root.style.setProperty('--app-text', theme.text);
    root.style.setProperty('--app-muted', theme.muted);
    root.style.setProperty('--app-accent', theme.accent);
    root.style.setProperty('--app-bright-accent', theme.brightAccent);
  },

  initTheme: () => {
    const current = ThemeService.getThemeMode();
    ThemeService.applyTheme(current);
  }
};
