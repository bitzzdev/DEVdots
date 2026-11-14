'use client';

import { useEffect, useState } from 'react';
import DesktopSim from '../../src/components/DesktopSim';

export default function DesktopPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#theme=')) {
      const theme = hash.replace('#theme=', '');
      window.location.search = `?theme=${theme}`;
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div className="terminal-block">
          <p><span className="command">$</span> <span className="output">Loading desktop environment...</span></p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: 0 }}>
      <DesktopSim />
    </div>
  );
}