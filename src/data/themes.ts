export interface Theme {
  id: string;
  name: string;
  colors: {
    '--bg-primary': string;
    '--bg-secondary': string;
    '--bg-tertiary': string;
    '--bg-hover': string;
    '--text-primary': string;
    '--text-secondary': string;
    '--text-muted': string;
    '--border-color': string;
    '--accent': string;
    '--accent-hover': string;
    '--danger': string;
  };
}

export const themes: Record<string, Theme> = {
  // Dark themes
  'default-dark': {
    id: 'default-dark',
    name: 'Ocean',
    colors: {
      '--bg-primary': '#1e1f25',
      '--bg-secondary': '#25262d',
      '--bg-tertiary': '#2d2e35',
      '--bg-hover': '#33343b',
      '--text-primary': '#e0e4e8',
      '--text-secondary': '#a0a8b0',
      '--text-muted': '#707880',
      '--border-color': '#3a3d45',
      '--accent': '#569cd6',
      '--accent-hover': '#4a8bc2',
      '--danger': '#f48771',
    },
  },
  'dark-purple': {
    id: 'dark-purple',
    name: 'Amethyst',
    colors: {
      '--bg-primary': '#1a1625',
      '--bg-secondary': '#221d32',
      '--bg-tertiary': '#2a2438',
      '--bg-hover': '#322a42',
      '--text-primary': '#e8e0f0',
      '--text-secondary': '#b8a8d0',
      '--text-muted': '#7a6a8a',
      '--border-color': '#3d3448',
      '--accent': '#a78bfa',
      '--accent-hover': '#8b5cf6',
      '--danger': '#f48771',
    },
  },
  'dark-green': {
    id: 'dark-green',
    name: 'Emerald',
    colors: {
      '--bg-primary': '#1a1f1e',
      '--bg-secondary': '#222827',
      '--bg-tertiary': '#2a322f',
      '--bg-hover': '#323b37',
      '--text-primary': '#e0f0e8',
      '--text-secondary': '#a8d0b8',
      '--text-muted': '#6a8a7a',
      '--border-color': '#344842',
      '--accent': '#4ade80',
      '--accent-hover': '#22c55e',
      '--danger': '#f48771',
    },
  },
  'dark-orange': {
    id: 'dark-orange',
    name: 'Amber',
    colors: {
      '--bg-primary': '#1f1a16',
      '--bg-secondary': '#27221d',
      '--bg-tertiary': '#2f2a24',
      '--bg-hover': '#37322b',
      '--text-primary': '#f0e8e0',
      '--text-secondary': '#d0b8a8',
      '--text-muted': '#8a7a6a',
      '--border-color': '#484234',
      '--accent': '#fb923c',
      '--accent-hover': '#f97316',
      '--danger': '#f48771',
    },
  },
  'dark-red': {
    id: 'dark-red',
    name: 'Crimson',
    colors: {
      '--bg-primary': '#1f1616',
      '--bg-secondary': '#271d1d',
      '--bg-tertiary': '#2f2424',
      '--bg-hover': '#372b2b',
      '--text-primary': '#f0e0e0',
      '--text-secondary': '#d0a8a8',
      '--text-muted': '#8a6a6a',
      '--border-color': '#483434',
      '--accent': '#ef4444',
      '--accent-hover': '#dc2626',
      '--danger': '#f48771',
    },
  },
  'dark-yellow': {
    id: 'dark-yellow',
    name: 'Gold',
    colors: {
      '--bg-primary': '#1f1f16',
      '--bg-secondary': '#27271d',
      '--bg-tertiary': '#2f2f24',
      '--bg-hover': '#37372b',
      '--text-primary': '#f0f0e0',
      '--text-secondary': '#d0d0a8',
      '--text-muted': '#8a8a6a',
      '--border-color': '#484834',
      '--accent': '#eab308',
      '--accent-hover': '#ca8a04',
      '--danger': '#f48771',
    },
  },
  'dark-penguin': {
    id: 'dark-penguin',
    name: 'Penguin',
    colors: {
      '--bg-primary': '#000000',
      '--bg-secondary': '#0a0a0a',
      '--bg-tertiary': '#141414',
      '--bg-hover': '#1e1e1e',
      '--text-primary': '#ffffff',
      '--text-secondary': '#e0e0e0',
      '--text-muted': '#b0b0b0',
      '--border-color': '#2a2a2a',
      '--accent': '#808080',
      '--accent-hover': '#666666',
      '--danger': '#ff4444',
    },
  },
  // Light themes
  'light': {
    id: 'light',
    name: 'Sky',
    colors: {
      '--bg-primary': '#f8f9fc',
      '--bg-secondary': '#f0f2f5',
      '--bg-tertiary': '#e8ebef',
      '--bg-hover': '#e0e4e8',
      '--text-primary': '#1a1d22',
      '--text-secondary': '#5a6066',
      '--text-muted': '#8a9096',
      '--border-color': '#d0d4da',
      '--accent': '#569cd6',
      '--accent-hover': '#4a8bc2',
      '--danger': '#e74c3c',
    },
  },
  'light-warm': {
    id: 'light-warm',
    name: 'Peach',
    colors: {
      '--bg-primary': '#fefaf6',
      '--bg-secondary': '#f9f4ef',
      '--bg-tertiary': '#f0e8e0',
      '--bg-hover': '#e8ddd0',
      '--text-primary': '#2a1f16',
      '--text-secondary': '#6b5a4a',
      '--text-muted': '#9a8a7a',
      '--border-color': '#d4c4b4',
      '--accent': '#fb923c',
      '--accent-hover': '#f97316',
      '--danger': '#e74c3c',
    },
  },
  'light-purple': {
    id: 'light-purple',
    name: 'Lavender',
    colors: {
      '--bg-primary': '#faf8fc',
      '--bg-secondary': '#f5f0fa',
      '--bg-tertiary': '#ede5f5',
      '--bg-hover': '#e5daf0',
      '--text-primary': '#2a1f2a',
      '--text-secondary': '#6b5a75',
      '--text-muted': '#9a8aa5',
      '--border-color': '#d4c4da',
      '--accent': '#a78bfa',
      '--accent-hover': '#8b5cf6',
      '--danger': '#e74c3c',
    },
  },
  'light-green': {
    id: 'light-green',
    name: 'Mint',
    colors: {
      '--bg-primary': '#f5fcf8',
      '--bg-secondary': '#f0faf5',
      '--bg-tertiary': '#e5f5ed',
      '--bg-hover': '#daf0e5',
      '--text-primary': '#1f2a1f',
      '--text-secondary': '#5a755a',
      '--text-muted': '#8aa58a',
      '--border-color': '#c4dac4',
      '--accent': '#4ade80',
      '--accent-hover': '#22c55e',
      '--danger': '#e74c3c',
    },
  },
  'light-red': {
    id: 'light-red',
    name: 'Blush',
    colors: {
      '--bg-primary': '#fcf5f5',
      '--bg-secondary': '#faf0f0',
      '--bg-tertiary': '#f5e5e5',
      '--bg-hover': '#f0dada',
      '--text-primary': '#2a1f1f',
      '--text-secondary': '#755a5a',
      '--text-muted': '#a58a8a',
      '--border-color': '#dac4c4',
      '--accent': '#ef4444',
      '--accent-hover': '#dc2626',
      '--danger': '#e74c3c',
    },
  },
  'light-yellow': {
    id: 'light-yellow',
    name: 'Butter',
    colors: {
      '--bg-primary': '#fcfcf5',
      '--bg-secondary': '#fafaf0',
      '--bg-tertiary': '#f5f5e5',
      '--bg-hover': '#f0f0da',
      '--text-primary': '#2a2a1f',
      '--text-secondary': '#75755a',
      '--text-muted': '#a5a58a',
      '--border-color': '#dadac4',
      '--accent': '#eab308',
      '--accent-hover': '#ca8a04',
      '--danger': '#e74c3c',
    },
  },
  'light-panda': {
    id: 'light-panda',
    name: 'Panda',
    colors: {
      '--bg-primary': '#ffffff',
      '--bg-secondary': '#f5f5f5',
      '--bg-tertiary': '#ebebeb',
      '--bg-hover': '#e0e0e0',
      '--text-primary': '#000000',
      '--text-secondary': '#333333',
      '--text-muted': '#666666',
      '--border-color': '#d0d0d0',
      '--accent': '#808080',
      '--accent-hover': '#666666',
      '--danger': '#cc0000',
    },
  },

  // Developer Themes (exact colors from official palettes)
  // Gruvbox (Medium contrast) - Dark
  'dev-gruvbox-dark': {
    id: 'dev-gruvbox-dark',
    name: 'Gruvbox Dark',
    colors: {
      '--bg-primary': '#282828',
      '--bg-secondary': '#3c3836',
      '--bg-tertiary': '#504945',
      '--bg-hover': '#665c54',
      '--text-primary': '#ebdbb2',
      '--text-secondary': '#bdae93',
      '--text-muted': '#928374',
      '--border-color': '#3c3836',
      '--accent': '#d65d0e',
      '--accent-hover': '#fe8019',
      '--danger': '#cc241d',
    },
  },
  // Gruvbox - Light
  'dev-gruvbox-light': {
    id: 'dev-gruvbox-light',
    name: 'Gruvbox Light',
    colors: {
      '--bg-primary': '#fbf1c7',
      '--bg-secondary': '#ebdbb2',
      '--bg-tertiary': '#d5c4a1',
      '--bg-hover': '#bdae93',
      '--text-primary': '#3c3836',
      '--text-secondary': '#504945',
      '--text-muted': '#7c6f64',
      '--border-color': '#bfaf86',
      '--accent': '#d65d0e',
      '--accent-hover': '#f28534',
      '--danger': '#cc241d',
    },
  },

  // Dracula - Dark only
  'dev-dracula-dark': {
    id: 'dev-dracula-dark',
    name: 'Dracula',
    colors: {
      '--bg-primary': '#282a36',
      '--bg-secondary': '#3d3f4d',
      '--bg-tertiary': '#44475a',
      '--bg-hover': '#3d3f4d',
      '--text-primary': '#f8f8f2',
      '--text-secondary': '#a6b0d8',
      '--text-muted': '#6272a4',
      '--border-color': '#44475a',
      '--accent': '#ff79c6',
      '--accent-hover': '#ffb3d9',
      '--danger': '#ff5555',
    },
  },

  // Nord - Dark
  'dev-nord-dark': {
    id: 'dev-nord-dark',
    name: 'Nord Dark',
    colors: {
      '--bg-primary': '#2e3440',
      '--bg-secondary': '#3b4252',
      '--bg-tertiary': '#434c5e',
      '--bg-hover': '#3b4252',
      '--text-primary': '#d8dee9',
      '--text-secondary': '#e5e9f0',
      '--text-muted': '#4c566a',
      '--border-color': '#434c5e',
      '--accent': '#88c0d0',
      '--accent-hover': '#81a1c1',
      '--danger': '#bf616a',
    },
  },
  // Nord - Light
  'dev-nord-light': {
    id: 'dev-nord-light',
    name: 'Nord Light',
    colors: {
      '--bg-primary': '#eceff4',
      '--bg-secondary': '#e5e9f0',
      '--bg-tertiary': '#d8dee9',
      '--bg-hover': '#dde3ea',
      '--text-primary': '#2e3440',
      '--text-secondary': '#3b4252',
      '--text-muted': '#4c566a',
      '--border-color': '#c5d0db',
      '--accent': '#5e81ac',
      '--accent-hover': '#81a1c1',
      '--danger': '#bf616a',
    },
  },

  // Monokai Pro - Dark
  'dev-monokai-pro-dark': {
    id: 'dev-monokai-pro-dark',
    name: 'Monokai Pro Dark',
    colors: {
      '--bg-primary': '#19181a',
      '--bg-secondary': '#221f22',
      '--bg-tertiary': '#2d2a2e',
      '--bg-hover': '#2d2a2e',
      '--text-primary': '#fcfcfa',
      '--text-secondary': '#c1c0c0',
      '--text-muted': '#939293',
      '--border-color': '#403e41',
      '--accent': '#ffd866',
      '--accent-hover': '#ffed7e',
      '--danger': '#ff6188',
    },
  },
  // Monokai Pro - Light
  'dev-monokai-pro-light': {
    id: 'dev-monokai-pro-light',
    name: 'Monokai Pro Light',
    colors: {
      '--bg-primary': '#faf4f2',
      '--bg-secondary': '#ede7e5',
      '--bg-tertiary': '#d3cdcc',
      '--bg-hover': '#f0f0ee',
      '--text-primary': '#29242a',
      '--text-secondary': '#706b6e',
      '--text-muted': '#918c8e',
      '--border-color': '#bfb9ba',
      '--accent': '#cc7a0a',
      '--accent-hover': '#e0994a',
      '--danger': '#e14775',
    },
  },

  // Solarized - Dark
  'dev-solarized-dark': {
    id: 'dev-solarized-dark',
    name: 'Solarized Dark',
    colors: {
      '--bg-primary': '#002b36',
      '--bg-secondary': '#073642',
      '--bg-tertiary': '#1a4d52',
      '--bg-hover': '#0a3a3f',
      '--text-primary': '#93a1a1',
      '--text-secondary': '#839496',
      '--text-muted': '#586e75',
      '--border-color': '#073642',
      '--accent': '#2aa198',
      '--accent-hover': '#268bd2',
      '--danger': '#dc322f',
    },
  },
  // Solarized - Light
  'dev-solarized-light': {
    id: 'dev-solarized-light',
    name: 'Solarized Light',
    colors: {
      '--bg-primary': '#fdf6e3',
      '--bg-secondary': '#eee8d5',
      '--bg-tertiary': '#e7dfd0',
      '--bg-hover': '#eee8d5',
      '--text-primary': '#586e75',
      '--text-secondary': '#657b83',
      '--text-muted': '#93a1a1',
      '--border-color': '#d6d0c5',
      '--accent': '#2aa198',
      '--accent-hover': '#268bd2',
      '--danger': '#dc322f',
    },
  },

  // One Dark - Dark
  'dev-onedark-dark': {
    id: 'dev-onedark-dark',
    name: 'One Dark',
    colors: {
      '--bg-primary': '#282c34',
      '--bg-secondary': '#313641',
      '--bg-tertiary': '#3e4451',
      '--bg-hover': '#3e4451',
      '--text-primary': '#abb2bf',
      '--text-secondary': '#828997',
      '--text-muted': '#5c6370',
      '--border-color': '#3e4451',
      '--accent': '#61afef',
      '--accent-hover': '#7cc4ff',
      '--danger': '#e06c75',
    },
  },
  // One Dark - Light
  'dev-onedark-light': {
    id: 'dev-onedark-light',
    name: 'One Dark Light',
    colors: {
      '--bg-primary': '#fafafa',
      '--bg-secondary': '#f3f3f3',
      '--bg-tertiary': '#e8e8e8',
      '--bg-hover': '#efefef',
      '--text-primary': '#383a42',
      '--text-secondary': '#696c77',
      '--text-muted': '#a0a1a7',
      '--border-color': '#d9dade',
      '--accent': '#4078f2',
      '--accent-hover': '#699cf5',
      '--danger': '#e45649',
    },
  },

  // Catppuccin - Mocha (dark)
  'dev-catppuccin-mocha': {
    id: 'dev-catppuccin-mocha',
    name: 'Catppuccin Mocha',
    colors: {
      '--bg-primary': '#1e1e2e',
      '--bg-secondary': '#181825',
      '--bg-tertiary': '#313244',
      '--bg-hover': '#45475a',
      '--text-primary': '#cdd6f4',
      '--text-secondary': '#bac2de',
      '--text-muted': '#7f849c',
      '--border-color': '#313244',
      '--accent': '#89b4fa',
      '--accent-hover': '#89dceb',
      '--danger': '#f38ba8',
    },
  },
  // Catppuccin - Latte (light)
  'dev-catppuccin-latte': {
    id: 'dev-catppuccin-latte',
    name: 'Catppuccin Latte',
    colors: {
      '--bg-primary': '#eff1f5',
      '--bg-secondary': '#e6e9ef',
      '--bg-tertiary': '#ccd0da',
      '--bg-hover': '#bcc0cc',
      '--text-primary': '#4c4f69',
      '--text-secondary': '#5c5f77',
      '--text-muted': '#8c8fa1',
      '--border-color': '#bcc0cc',
      '--accent': '#1e66f5',
      '--accent-hover': '#04a5e5',
      '--danger': '#d20f39',
    },
  },

  // Tokyo Night - Storm (dark)
  'dev-tokyonight-storm': {
    id: 'dev-tokyonight-storm',
    name: 'Tokyo Night Storm',
    colors: {
      '--bg-primary': '#24283b',
      '--bg-secondary': '#1f2335',
      '--bg-tertiary': '#292e42',
      '--bg-hover': '#292e42',
      '--text-primary': '#c0caf5',
      '--text-secondary': '#a9b1d6',
      '--text-muted': '#565f89',
      '--border-color': '#292e42',
      '--accent': '#7aa2f7',
      '--accent-hover': '#7ec8ff',
      '--danger': '#f7768e',
    },
  },
  // Tokyo Night - Day (light)
  'dev-tokyonight-day': {
    id: 'dev-tokyonight-day',
    name: 'Tokyo Night Day',
    colors: {
      '--bg-primary': '#e1e2e7',
      '--bg-secondary': '#d0d5e3',
      '--bg-tertiary': '#c4c8da',
      '--bg-hover': '#c4c8da',
      '--text-primary': '#3760bf',
      '--text-secondary': '#6172b0',
      '--text-muted': '#848cb5',
      '--border-color': '#c4c8da',
      '--accent': '#2e7de9',
      '--accent-hover': '#4a8cff',
      '--danger': '#c64343',
    },
  },

  // Ayu - Mirage (dark)
  'dev-ayu-mirage': {
    id: 'dev-ayu-mirage',
    name: 'Ayu Mirage',
    colors: {
      '--bg-primary': '#242936',
      '--bg-secondary': '#1f2430',
      '--bg-tertiary': '#282e3b',
      '--bg-hover': '#282e3b',
      '--text-primary': '#cccac2',
      '--text-secondary': '#707a8c',
      '--text-muted': '#6e7c8f',
      '--border-color': '#282e3b',
      '--accent': '#ffcc66',
      '--accent-hover': '#ffd980',
      '--danger': '#ff6666',
    },
  },
  // Ayu - Light
  'dev-ayu-light': {
    id: 'dev-ayu-light',
    name: 'Ayu Light',
    colors: {
      '--bg-primary': '#fcfcfc',
      '--bg-secondary': '#f8f9fa',
      '--bg-tertiary': '#ebeef0',
      '--bg-hover': '#fafafa',
      '--text-primary': '#5c6166',
      '--text-secondary': '#828e9f',
      '--text-muted': '#adaeb1',
      '--border-color': '#d5d3ce',
      '--accent': '#f29718',
      '--accent-hover': '#f5ac47',
      '--danger': '#e65050',
    },
  },

  // Night Owl - Dark
  'dev-nightowl-dark': {
    id: 'dev-nightowl-dark',
    name: 'Night Owl Dark',
    colors: {
      '--bg-primary': '#011627',
      '--bg-secondary': '#0b253a',
      '--bg-tertiary': '#0b2942',
      '--bg-hover': '#0b2942',
      '--text-primary': '#d6deeb',
      '--text-secondary': '#b0c9e7',
      '--text-muted': '#637777',
      '--border-color': '#1a2332',
      '--accent': '#82aaff',
      '--accent-hover': '#a4c7ff',
      '--danger': '#ef5350',
    },
  },
  // Night Owl - Light
  'dev-nightowl-light': {
    id: 'dev-nightowl-light',
    name: 'Night Owl Light',
    colors: {
      '--bg-primary': '#fbfbfb',
      '--bg-secondary': '#f0f0f0',
      '--bg-tertiary': '#e3e3e3',
      '--bg-hover': '#ebebeb',
      '--text-primary': '#403f53',
      '--text-secondary': '#545454',
      '--text-muted': '#989fb1',
      '--border-color': '#d4d4d4',
      '--accent': '#4876d6',
      '--accent-hover': '#288ed7',
      '--danger': '#de3d3b',
    },
  },

  // Everforest - Dark (medium)
  'dev-everforest-dark': {
    id: 'dev-everforest-dark',
    name: 'Everforest Dark',
    colors: {
      '--bg-primary': '#2d353b',
      '--bg-secondary': '#343f44',
      '--bg-tertiary': '#3d484d',
      '--bg-hover': '#3d484d',
      '--text-primary': '#d3c6aa',
      '--text-secondary': '#9da9a0',
      '--text-muted': '#859289',
      '--border-color': '#475258',
      '--accent': '#a7c080',
      '--accent-hover': '#b8d4a8',
      '--danger': '#e67e80',
    },
  },
  // Everforest - Light (medium)
  'dev-everforest-light': {
    id: 'dev-everforest-light',
    name: 'Everforest Light',
    colors: {
      '--bg-primary': '#fdf6e3',
      '--bg-secondary': '#efebd4',
      '--bg-tertiary': '#e6e2cc',
      '--bg-hover': '#e0dcc7',
      '--text-primary': '#5c6a72',
      '--text-secondary': '#a6b0a0',
      '--text-muted': '#939f91',
      '--border-color': '#bdc3af',
      '--accent': '#8da101',
      '--accent-hover': '#35a77c',
      '--danger': '#f85552',
    },
  },

  // Kanagawa - Wave (dark)
  'dev-kanagawa-wave': {
    id: 'dev-kanagawa-wave',
    name: 'Kanagawa Wave',
    colors: {
      '--bg-primary': '#1f1f28',
      '--bg-secondary': '#181820',
      '--bg-tertiary': '#2a2a37',
      '--bg-hover': '#2a2a37',
      '--text-primary': '#dcd7ba',
      '--text-secondary': '#c8c093',
      '--text-muted': '#727169',
      '--border-color': '#2a2a37',
      '--accent': '#7aa89f',
      '--accent-hover': '#98d1c0',
      '--danger': '#c34043',
    },
  },
  // Kanagawa - Lotus (light)
  'dev-kanagawa-lotus': {
    id: 'dev-kanagawa-lotus',
    name: 'Kanagawa Lotus',
    colors: {
      '--bg-primary': '#f2ecbc',
      '--bg-secondary': '#dcd5ac',
      '--bg-tertiary': '#e7dba0',
      '--bg-hover': '#e7dba0',
      '--text-primary': '#545464',
      '--text-secondary': '#43436c',
      '--text-muted': '#716e61',
      '--border-color': '#e4d794',
      '--accent': '#6f894e',
      '--accent-hover': '#5e857a',
      '--danger': '#e82424',
    },
  },

  // Rosé Pine - Dark (main)
  'dev-rosepine-dark': {
    id: 'dev-rosepine-dark',
    name: 'Rosé Pine',
    colors: {
      '--bg-primary': '#191724',
      '--bg-secondary': '#1f1d2e',
      '--bg-tertiary': '#26233a',
      '--bg-hover': '#21202e',
      '--text-primary': '#e0def4',
      '--text-secondary': '#908caa',
      '--text-muted': '#6e6a86',
      '--border-color': '#403d52',
      '--accent': '#ebbcba',
      '--accent-hover': '#9ccfd8',
      '--danger': '#eb6f92',
    },
  },
  // Rosé Pine - Dawn (light)
  'dev-rosepine-light': {
    id: 'dev-rosepine-light',
    name: 'Rosé Pine Dawn',
    colors: {
      '--bg-primary': '#faf4ed',
      '--bg-secondary': '#fffaf3',
      '--bg-tertiary': '#f2e9e1',
      '--bg-hover': '#f4ede8',
      '--text-primary': '#464261',
      '--text-secondary': '#797593',
      '--text-muted': '#9893a5',
      '--border-color': '#dfdad9',
      '--accent': '#d7827e',
      '--accent-hover': '#56949f',
      '--danger': '#b4637a',
    },
  },

  // Horizon - Dark only
  'dev-horizon-dark': {
    id: 'dev-horizon-dark',
    name: 'Horizon Dark',
    colors: {
      '--bg-primary': '#1c1e26',
      '--bg-secondary': '#232530',
      '--bg-tertiary': '#2e303e',
      '--bg-hover': '#2e303e',
      '--text-primary': '#d5d8da',
      '--text-secondary': '#c8cdd0',
      '--text-muted': '#6c6f93',
      '--border-color': '#1a1c23',
      '--accent': '#e95378',
      '--accent-hover': '#fab38e',
      '--danger': '#e95678',
    },
  },

  // Flexoki - Dark (https://stephango.com/flexoki)
  'dev-flexoki-dark': {
    id: 'dev-flexoki-dark',
    name: 'Flexoki Dark',
    colors: {
      '--bg-primary': '#100F0F',
      '--bg-secondary': '#1C1B1A',
      '--bg-tertiary': '#282726',
      '--bg-hover': '#343331',
      '--text-primary': '#CECDC3',
      '--text-secondary': '#878580',
      '--text-muted': '#575653',
      '--border-color': '#343331',
      '--accent': '#3AA99F',
      '--accent-hover': '#5ABDAC',
      '--danger': '#D14D41',
    },
  },
  // Flexoki - Light
  'dev-flexoki-light': {
    id: 'dev-flexoki-light',
    name: 'Flexoki Light',
    colors: {
      '--bg-primary': '#FFFCF0',
      '--bg-secondary': '#F2F0E5',
      '--bg-tertiary': '#E6E4D9',
      '--bg-hover': '#DAD8CE',
      '--text-primary': '#100F0F',
      '--text-secondary': '#6F6E69',
      '--text-muted': '#B7B5AC',
      '--border-color': '#DAD8CE',
      '--accent': '#24837B',
      '--accent-hover': '#3AA99F',
      '--danger': '#AF3029',
    },
  },

  // Ferra - Dark only (https://github.com/casperstorm/ferra)
  'dev-ferra-dark': {
    id: 'dev-ferra-dark',
    name: 'Ferra Dark',
    colors: {
      '--bg-primary': '#2b292d',
      '--bg-secondary': '#383539',
      '--bg-tertiary': '#4d424b',
      '--bg-hover': '#6f5d63',
      '--text-primary': '#fecdb2',
      '--text-secondary': '#d1d1e0',
      '--text-muted': '#6f5d63',
      '--border-color': '#4d424b',
      '--accent': '#ffa07a',
      '--accent-hover': '#f6b6c9',
      '--danger': '#e06b75',
    },
  },

  // Ashen - Dark only (https://github.com/ficd0/ashen.nvim)
  'dev-ashen-dark': {
    id: 'dev-ashen-dark',
    name: 'Ashen Dark',
    colors: {
      '--bg-primary': '#121212',
      '--bg-secondary': '#191919',
      '--bg-tertiary': '#212121',
      '--bg-hover': '#323232',
      '--text-primary': '#b4b4b4',
      '--text-secondary': '#949494',
      '--text-muted': '#737373',
      '--border-color': '#323232',
      '--accent': '#B14242',
      '--accent-hover': '#DF6464',
      '--danger': '#C53030',
    },
  },
};
export type DeveloperThemePair = {
  key: string;
  dark: Theme;
  light: Theme | null;
};

const DEVELOPER_THEME_PAIR_CONFIG: Array<{
  key: string;
  darkId: ThemeId;
  lightId?: ThemeId;
}> = [
  { key: 'gruvbox', darkId: 'dev-gruvbox-dark', lightId: 'dev-gruvbox-light' },
  { key: 'dracula', darkId: 'dev-dracula-dark' },
  { key: 'nord', darkId: 'dev-nord-dark', lightId: 'dev-nord-light' },
  { key: 'monokai-pro', darkId: 'dev-monokai-pro-dark', lightId: 'dev-monokai-pro-light' },
  { key: 'solarized', darkId: 'dev-solarized-dark', lightId: 'dev-solarized-light' },
  { key: 'onedark', darkId: 'dev-onedark-dark', lightId: 'dev-onedark-light' },
  { key: 'catppuccin', darkId: 'dev-catppuccin-mocha', lightId: 'dev-catppuccin-latte' },
  { key: 'tokyonight', darkId: 'dev-tokyonight-storm', lightId: 'dev-tokyonight-day' },
  { key: 'ayu', darkId: 'dev-ayu-mirage', lightId: 'dev-ayu-light' },
  { key: 'nightowl', darkId: 'dev-nightowl-dark', lightId: 'dev-nightowl-light' },
  { key: 'everforest', darkId: 'dev-everforest-dark', lightId: 'dev-everforest-light' },
  { key: 'kanagawa', darkId: 'dev-kanagawa-wave', lightId: 'dev-kanagawa-lotus' },
  { key: 'rosepine', darkId: 'dev-rosepine-dark', lightId: 'dev-rosepine-light' },
  { key: 'horizon', darkId: 'dev-horizon-dark' },
  { key: 'flexoki', darkId: 'dev-flexoki-dark', lightId: 'dev-flexoki-light' },
  { key: 'ferra', darkId: 'dev-ferra-dark' },
  { key: 'ashen', darkId: 'dev-ashen-dark' },
];

export function getDeveloperThemePairs(): DeveloperThemePair[] {
  return DEVELOPER_THEME_PAIR_CONFIG.map(({ key, darkId, lightId }) => ({
    key,
    dark: themes[darkId],
    light: lightId ? themes[lightId] ?? null : null,
  }));
}

// ---------------------------------------------------------------------------
// Site-side additions. Everything above this line is ported verbatim from the
// app (`note-app/src/utils/themes.ts`) so the website and the product are
// literally the same palettes — re-copy this block on any theme change.
// ---------------------------------------------------------------------------

export type ThemeId = keyof typeof themes;

/** Relative luminance of a #rrggbb string, 0 (black) – 1 (white). */
function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export type ThemeMode = 'dark' | 'light';

export interface SiteTheme extends Theme {
  mode: ThemeMode;
  developer: boolean;
}

export const allThemes: SiteTheme[] = Object.values(themes).map((t) => ({
  ...t,
  mode: luminance(t.colors['--bg-primary']) > 0.35 ? 'light' : 'dark',
  developer: t.id.startsWith('dev-'),
}));

export const builtInThemes = allThemes.filter((t) => !t.developer);
export const developerThemes = allThemes.filter((t) => t.developer);

export const THEME_COUNT = allThemes.length;
export const DEVELOPER_THEME_COUNT = developerThemes.length;

export const DEFAULT_THEME_ID = 'default-dark';
export const defaultTheme = allThemes.find((t) => t.id === DEFAULT_THEME_ID)!;

/** `--bg-primary: #1e1f25; --accent: #569cd6; …` for inline style attributes. */
export function themeVars(theme: Theme): string {
  return Object.entries(theme.colors)
    .map(([k, v]) => `${k}:${v}`)
    .join(';');
}
