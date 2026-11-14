// The nine themes the installer seeds under ~/Pictures/Wallpapers/<theme>.
// Wallpaper file names mirror install.sh's seed_theme block exactly.
// Accents are approximations used only for CSS swatches and gradients.
export const THEMES = [
  {
    name: 'monokai',
    description: 'Classic monokai. Dusk, ember and pulse variants.',
    accent: '#a6e22e',
    swatches: ['#a6e22e', '#f92672', '#66d9ef'],
    wallpapers: ['monokai-dusk.png', 'monokai-ember.png', 'monokai-pulse.png'],
    real: false,
  },
  {
    name: 'matugen',
    description: 'Color generated from your wallpaper by matugen.',
    accent: '#fcb974',
    swatches: ['#fcb974', '#bfcc9b', '#e1c1a3'],
    wallpapers: ['leaves25.png', 'leaves11-dark.png', 'leaves-dark.png'],
    real: true,
  },
  {
    name: 'monokai-pro',
    description: 'Monokai Pro. Same three wallpapers, pro palette.',
    accent: '#ffd866',
    swatches: ['#ffd866', '#fc9867', '#ff6188'],
    wallpapers: ['monokai-pro-dusk.png', 'monokai-pro-ember.png', 'monokai-pro-pulse.png'],
    real: false,
  },
  {
    name: 'monokai-remastered',
    description: 'Monokai Remastered, tuned contrast.',
    accent: '#e6db74',
    swatches: ['#e6db74', '#fd971f', '#ae81ff'],
    wallpapers: ['monokai-remastered-dusk.png', 'monokai-remastered-ember.png', 'monokai-remastered-pulse.png'],
    real: false,
  },
  {
    name: 'monokai-dimmed',
    description: 'Monokai Dimmed for longer sessions.',
    accent: '#a89984',
    swatches: ['#a89984', '#75715e', '#cfcfc2'],
    wallpapers: ['monokai-dimmed-dusk.png', 'monokai-dimmed-ember.png', 'monokai-dimmed-pulse.png'],
    real: false,
  },
  {
    name: 'catppuccin-mocha',
    description: 'Catppuccin Mocha. Mauve accent, pastel UI.',
    accent: '#cba6f7',
    swatches: ['#cba6f7', '#f5c2e7', '#a6e3a1'],
    wallpapers: ['catppuccin-mocha-dusk.png', 'catppuccin-mocha-ember.png', 'catppuccin-mocha-pulse.png'],
    real: false,
  },
  {
    name: 'matcha',
    description: 'Matcha. Soft green, low contrast.',
    accent: '#7da87b',
    swatches: ['#7da87b', '#b5cea8', '#4f6f52'],
    wallpapers: ['matcha-dusk.png', 'matcha-ember.png', 'matcha-pulse.png'],
    real: false,
  },
  {
    name: 'dracula',
    description: 'Dracula. Purple accent, dark palette.',
    accent: '#bd93f9',
    swatches: ['#bd93f9', '#ff79c6', '#50fa7b'],
    wallpapers: ['dracula-dusk.png', 'dracula-ember.png', 'dracula-pulse.png'],
    real: false,
  },
  {
    name: 'nord',
    description: 'Nord. Arctic bluish palette.',
    accent: '#88c0d0',
    swatches: ['#88c0d0', '#81a1c1', '#a3be8c'],
    wallpapers: ['nord-dusk.png', 'nord-ember.png', 'nord-pulse.png'],
    real: false,
  },
];

export const DEFAULT_THEME = THEMES.find((t) => t.name === 'monokai').name;
export const getTheme = (name) => THEMES.find((t) => t.name === name) || THEMES[0];
