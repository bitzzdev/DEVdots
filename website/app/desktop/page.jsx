'use client';

import DesktopSim from '../../src/components/DesktopSim';

// Full-screen desktop simulation. The site navbar and footer hide themselves
// on this route so the sim owns the viewport, like a real Hyprland session.
export default function DesktopPage() {
  return <DesktopSim />;
}
