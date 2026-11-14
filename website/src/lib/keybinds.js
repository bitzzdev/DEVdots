// Transcribed from hypr/keybinds.lua. SUPER is the Super key, SHIFT is
// Shift, CTRL is Control, ALT is Alt. If a bind changes there, update it
// here so the site stays a faithful mirror of the dotfiles.
export const KEYBIND_GROUPS = [
  {
    title: 'Apps and windows',
    binds: [
      ['SUPER + T', 'Terminal'],
      ['SUPER + Q', 'Close window'],
      ['SUPER + E', 'File manager (Nautilus)'],
      ['SUPER + F', 'Fullscreen window'],
      ['SUPER + W', 'Browser (Chromium, forced dark mode)'],
      ['SUPER + L', 'Lock screen (hyprlock)'],
      ['SUPER + D', 'Quick shelf toggle'],
      ['SUPER + C', 'Chromium'],
      ['SUPER + H', 'Toggle floating'],
      ['SUPER + CTRL + F', 'Toggle floating'],
      ['SUPER + CTRL + Q', 'Exit Hyprland'],
      ['SUPER + CTRL + R', 'Resize mode (arrows, repeatable)'],
      ['SUPER + SHIFT + mouse wheel', 'Move window to workspace'],
      ['SUPER + mouse wheel', 'Cycle workspaces'],
    ],
  },
  {
    title: 'Workspaces',
    binds: [
      ['SUPER + 1 to 9', 'Focus workspace'],
      ['SUPER + SHIFT + 1 to 9', 'Move window to workspace'],
      ['SUPER + 0', 'Focus workspace 10'],
      ['SUPER + SHIFT + 0', 'Move window to workspace 10'],
    ],
  },
  {
    title: 'Launcher and search',
    binds: [
      ['SUPER + SPACE', 'Rofi app launcher'],
      ['ALT + SPACE', 'Spotlight search (apps, commands, files, windows)'],
      ['SUPER + SHIFT + SPACE', 'wofi launcher'],
      ['SUPER + V', 'Clipboard history'],
      ['SUPER + SHIFT + V', 'Delete clipboard entry'],
      ['SUPER + ALT + V', 'Wipe clipboard history'],
    ],
  },
  {
    title: 'Theming and media',
    binds: [
      ['SUPER + SHIFT + T', 'Theme selector (pick theme, then wallpaper)'],
      ['SUPER + SHIFT + W', 'Wallpaper selector'],
      ['SUPER + P', 'Power menu'],
      ['SUPER + N', 'Notification center'],
      ['Multimedia keys', 'Volume, mic mute, brightness, play/pause, next/prev'],
    ],
  },
  {
    title: 'Screenshots and OCR',
    binds: [
      ['SUPER + SHIFT + S', 'Region screenshot (grim + slurp, copied)'],
      ['SUPER + SHIFT + O', 'eink-ocr'],
      ['PRINT', 'Full screenshot (grim, copied)'],
      ['SUPER + SHIFT + C', 'Color picker, hex copied to clipboard'],
      ['SUPER + R', 'Record fullscreen'],
      ['SUPER + SHIFT + R', 'Record region'],
    ],
  },
];

// The binds the site documents. Kept as a constant so pages and tests share
// one source of truth.
export const KEYBINDS_NOTE =
  'Transcribed from hypr/keybinds.lua. On the real setup SUPER+SHIFT+T opens the theme selector and SUPER+SHIFT+W the wallpaper picker.';
