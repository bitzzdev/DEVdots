'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { THEMES, getTheme, DEFAULT_THEME } from '../lib/themes';
import { ORG_NAME } from '../lib/site';

const WORKSPACES = 10;

const LAUNCHER_APPS = [
  { name: 'Terminal', hint: 'kitty', run: 'terminal' },
  { name: 'Files', hint: 'Nautilus', run: 'files' },
  { name: 'Browser', hint: 'Chromium', run: 'browser' },
  { name: 'Theme selector', hint: 'SUPER+SHIFT+T', run: 'themes' },
  { name: 'Wallpaper selector', hint: 'SUPER+SHIFT+W', run: 'wallpaper' },
  { name: 'Keybinds', hint: 'hypr/keybinds.lua', run: 'keybinds' },
  { name: 'Clipboard history', hint: 'cliphist', run: 'clipboard' },
  { name: 'Power menu', hint: 'system-power.sh', run: 'power' },
  { name: 'Lock screen', hint: 'hyprlock', run: 'lock' },
];

export default function DesktopSim() {
  const [themeName, setThemeName] = useState(DEFAULT_THEME);
  const [wallIdx, setWallIdx] = useState(0);
  const [overlay, setOverlay] = useState(null); // launcher | themes | power | files
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [workspace, setWorkspace] = useState(1);
  const [toast, setToast] = useState(null);
  const [lines, setLines] = useState([
    { text: `${ORG_NAME}dots shell · type 'help' for commands`, kind: 'dim' },
  ]);
  const [input, setInput] = useState('');
  const [pos, setPos] = useState({ x: '5%', y: '16%' });
  const [stats, setStats] = useState({ cpu: 12, mem: 34, vol: 60 });
  const [launcherQuery, setLauncherQuery] = useState('');
  const termRef = useRef(null);
  const dragRef = useRef(null);
  const theme = getTheme(themeName);

  const say = useCallback((text, kind) => {
    setToast({ text, kind: kind || 'info' });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  const applyTheme = useCallback((name) => {
    const next = getTheme(name);
    setThemeName(next.name);
    setWallIdx(0);
    document.documentElement.style.setProperty('--primary', next.accent);
    document.documentElement.style.setProperty('--primary-fixed', next.accent);
    say(`theme: ${next.name}`);
  }, [say]);

  // Read ?theme= from the URL once, so /themes can deep-link into the sim.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('theme');
    if (q) applyTheme(q);
  }, [applyTheme]);

  // Waybar-style live stats.
  useEffect(() => {
    const id = setInterval(() => {
      setStats((s) => ({
        cpu: (s.cpu + Math.floor(Math.random() * 7) - 3 + 100) % 100,
        mem: (s.mem + Math.floor(Math.random() * 5) - 2 + 100) % 100,
        vol: s.vol,
      }));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const closeOverlays = useCallback(() => setOverlay(null), []);

  const toggleFullscreen = useCallback(() => {
    const frame = document.getElementById('desktop-frame');
    if (!frame) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      frame.requestFullscreen?.();
    }
  }, []);

  // Keybinds. Mirrors hypr/keybinds.lua for the subset this sim implements.
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Escape') {
        closeOverlays();
        return;
      }
      const typing = e.target instanceof HTMLInputElement;
      if (typing) return;
      if (!e.metaKey && !e.ctrlKey) return;
      const shift = e.shiftKey;
      if (e.code === 'Space') {
        e.preventDefault();
        setOverlay((o) => (o === 'launcher' ? null : 'launcher'));
      } else if (shift && e.code === 'KeyT') {
        e.preventDefault();
        setOverlay((o) => (o === 'themes' ? null : 'themes'));
      } else if (e.code === 'KeyT') {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      } else if (e.code === 'KeyE') {
        e.preventDefault();
        setOverlay((o) => (o === 'files' ? null : 'files'));
      } else if (e.code === 'KeyF') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.code === 'KeyP') {
        e.preventDefault();
        setOverlay((o) => (o === 'power' ? null : 'power'));
      } else if (e.code === 'KeyN') {
        e.preventDefault();
        say('notification center: not simulated');
      } else if (e.code === 'KeyQ') {
        e.preventDefault();
        setTerminalOpen(false);
        say('window closed (simulated)');
      } else if (/^Digit[1-9]$/.test(e.code)) {
        e.preventDefault();
        setWorkspace(Number(e.code.slice(5)));
      } else if (e.code === 'Digit0') {
        e.preventDefault();
        setWorkspace(10);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeOverlays, say, toggleFullscreen]);

  // Drag the terminal window by its title bar.
  const onBarPointerDown = (e) => {
    const frame = document.getElementById('desktop-frame');
    const rect = frame.getBoundingClientRect();
    const win = e.currentTarget.parentElement.getBoundingClientRect();
    dragRef.current = {
      dx: e.clientX - win.left,
      dy: e.clientY - win.top,
      rect,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onBarPointerMove = (e) => {
    if (!dragRef.current) return;
    const { dx, dy, rect } = dragRef.current;
    const x = Math.min(Math.max(e.clientX - rect.left - dx, 0), rect.width - 200);
    const y = Math.min(Math.max(e.clientY - rect.top - dy, 0), rect.height - 80);
    setPos({ x: `${x}px`, y: `${y}px` });
  };
  const onBarPointerUp = () => {
    dragRef.current = null;
  };

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setLines((ls) => [...ls, { text: `$ ${cmd}`, kind: 'cmd' }]);
    const [bin, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ');
    switch (bin) {
      case 'help':
        setLines((ls) => [
          ...ls,
          ...['help | theme <name> | wallpaper <1-3> | keybinds | install | date | neofetch | clear | exit'].map(
            (t) => ({ text: t, kind: 'dim' }),
          ),
        ]);
        break;
      case 'theme':
        if (arg && THEMES.some((t) => t.name === arg)) {
          applyTheme(arg);
        } else {
          setLines((ls) => [
            ...ls,
            { text: `themes: ${THEMES.map((t) => t.name).join(' ')}`, kind: 'dim' },
          ]);
        }
        break;
      case 'wallpaper': {
        const n = Number(arg);
        if (n >= 1 && n <= theme.wallpapers.length) {
          setWallIdx(n - 1);
          say(`wallpaper: ${theme.wallpapers[n - 1]}`);
        } else {
          say(`wallpaper: pick 1 to ${theme.wallpapers.length}`, 'error');
        }
        break;
      }
      case 'keybinds':
        window.open('/keybinds', '_blank');
        break;
      case 'install':
        setLines((ls) => [
          ...ls,
          ...[
            'git clone https://gitlab.com/bitzzdev/devdots.git',
            'cd devdots',
            './install.sh',
          ].map((t) => ({ text: t, kind: 'dim' })),
        ]);
        break;
      case 'date':
        setLines((ls) => [...ls, { text: new Date().toString(), kind: 'dim' }]);
        break;
      case 'neofetch':
        setLines((ls) => [
          ...ls,
          ...[
            `${ORG_NAME}dots @ devdots`,
            'os: Arch Linux (x86_64)',
            'wm: Hyprland',
            'shell: fish',
            'font: JetBrains Mono Nerd Font',
            `theme: ${theme.name} (${theme.wallpapers[wallIdx]})`,
          ].map((t) => ({ text: t, kind: 'dim' })),
        ]);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
        setTerminalOpen(false);
        break;
      default:
        setLines((ls) => [...ls, { text: `${bin}: command not found`, kind: 'dim' }]);
    }
    setInput('');
  };

  const runApp = (app) => {
    closeOverlays();
    switch (app.run) {
      case 'terminal':
        setTerminalOpen(true);
        break;
      case 'files':
        setOverlay('files');
        break;
      case 'themes':
        setOverlay('themes');
        break;
      case 'wallpaper':
        say('wallpaper selector: use the theme picker (simulated)');
        break;
      case 'keybinds':
        window.open('/keybinds', '_blank');
        break;
      case 'power':
        setOverlay('power');
        break;
      case 'clipboard':
        say('clipboard history: not simulated');
        break;
      case 'lock':
        say('hyprlock: not simulated');
        break;
      default:
        say(`${app.name}: not simulated`);
    }
  };

  const launcherApps = LAUNCHER_APPS.filter((a) =>
    a.name.toLowerCase().includes(launcherQuery.toLowerCase()),
  );

  const wallpaper = theme.wallpapers[wallIdx];
  const wallpaperStyle = theme.real
    ? { backgroundImage: `url(/wallpapers/matugen/${wallpaper})` }
    : {
        backgroundImage: `linear-gradient(135deg, ${theme.swatches[0]}33, ${theme.swatches[1]}22 50%, var(--background))`,
      };

  return (
    <div className="desktop" id="desktop-frame">
      <div className="wallpaper" style={wallpaperStyle} />

      {/* waybar, mirroring waybar/config.jsonc modules */}
      <div className="waybar" style={{ position: 'absolute', left: 0, right: 0, top: 0 }}>
        <div className="modules">
          <span className="mod" style={{ letterSpacing: '2px' }}>
            {Array.from({ length: WORKSPACES }, (_, i) => i + 1)
              .map((n) => (n === workspace ? String(n).padStart(2, '0') : '  '))
              .join(' ')}
          </span>
          <span className="mod">=^.^=</span>
          <span className="mod">paused</span>
        </div>
        <div className="modules">
          <span className="clock">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="modules">
          <span className="mod">tray</span>
          <span className="mod">shelf</span>
          <span className="mod">rec</span>
          <span className="mod">br 70%</span>
          <span className="mod">cpu {stats.cpu}%</span>
          <span className="mod">mem {stats.mem}%</span>
          <span className="mod">bal</span>
          <span className="mod">net</span>
          <span className="mod">bt</span>
          <button
            type="button"
            className="mod"
            onClick={() => setOverlay('power')}
            style={{ background: 'none', color: 'inherit', border: 'none', font: 'inherit' }}
          >
            &#9211;
          </button>
        </div>
      </div>

      {/* terminal window */}
      {terminalOpen && (
        <div className="win" style={{ left: pos.x, top: pos.y, width: 'min(640px, 80vw)', height: '52%' }}>
          <div
            className="win-bar"
            onPointerDown={onBarPointerDown}
            onPointerMove={onBarPointerMove}
            onPointerUp={onBarPointerUp}
          >
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span>kitty · {ORG_NAME}dots</span>
          </div>
          <div className="win-body" ref={termRef}>
            {lines.map((l, i) => (
              <div key={i} className={`line ${l.kind}`}>
                {l.text}
              </div>
            ))}
          </div>
          <form
            className="win-input"
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
          >
            <span>{workspace} ·</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="dev@devdots:~$"
              aria-label="terminal"
              autoFocus
            />
          </form>
        </div>
      )}

      {/* rofi launcher */}
      {overlay === 'launcher' && (
        <div className="overlay" onClick={closeOverlays}>
          <div className="rofi" onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              value={launcherQuery}
              onChange={(e) => setLauncherQuery(e.target.value)}
              placeholder="rofi -show drun"
              aria-label="launcher"
            />
            {launcherApps.map((app) => (
              <button type="button" key={app.name} className="opt" onClick={() => runApp(app)}>
                <span>{app.name}</span>
                <span className="hint">{app.hint}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* theme selector, SUPER+SHIFT+T */}
      {overlay === 'themes' && (
        <div className="overlay" onClick={closeOverlays}>
          <div className="rofi" onClick={(e) => e.stopPropagation()}>
            <input readOnly value="theme-selector.sh · pick a theme" aria-label="theme selector" />
            <div className="rofi-grid">
              {THEMES.map((t) => (
                <button
                  type="button"
                  key={t.name}
                  className={'opt' + (t.name === themeName ? ' selected' : '')}
                  onClick={() => applyTheme(t.name)}
                >
                  <span className="swatch" aria-hidden="true">
                    {t.swatches.map((c) => (
                      <span key={c} style={{ background: c }} />
                    ))}
                  </span>
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* file manager, SUPER+E */}
      {overlay === 'files' && (
        <div className="overlay" onClick={closeOverlays}>
          <div className="rofi" onClick={(e) => e.stopPropagation()}>
            <input readOnly value="~/Pictures/Wallpapers" aria-label="files" />
            {THEMES.map((t) => (
              <button type="button" key={t.name} className="opt" onClick={() => applyTheme(t.name)}>
                <span>{t.name}/</span>
                <span className="hint">{t.wallpapers.length} files</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* power menu, SUPER+P */}
      {overlay === 'power' && (
        <div className="overlay" onClick={closeOverlays}>
          <div className="rofi" onClick={(e) => e.stopPropagation()}>
            <input readOnly value="system-power.sh" aria-label="power" />
            {['Suspend', 'Reboot', 'Shutdown', 'Logout'].map((a) => (
              <button type="button" key={a} className="opt" onClick={() => { closeOverlays(); say(`${a.toLowerCase()}: simulated`); }}>
                <span>{a}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="hintbar">
        <span><kbd>SUPER+SPACE</kbd> launcher</span>
        <span><kbd>SUPER+SHIFT+T</kbd> themes</span>
        <span><kbd>SUPER+T</kbd> terminal</span>
        <span><kbd>SUPER+E</kbd> files</span>
        <span><kbd>SUPER+F</kbd> fullscreen</span>
        <span><kbd>SUPER+P</kbd> power</span>
        <span><kbd>SUPER+1-0</kbd> workspaces</span>
        <span><kbd>ESC</kbd> close</span>
      </div>

      {toast && <div className={'toast' + (toast.kind === 'error' ? ' error' : '')}>{toast.text}</div>}
    </div>
  );
}
