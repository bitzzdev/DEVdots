import DesktopSim from '../../src/components/DesktopSim';

export const metadata = {
  title: 'Desktop simulation · DEVdots',
  description:
    'A full-screen simulation of the DEVdots desktop: waybar, kitty, rofi and the SUPER+SHIFT+T theme selector, driven by the real keybinds.',
  robots: { index: false, follow: false },
};

export default function DesktopPage() {
  return <DesktopSim />;
}
