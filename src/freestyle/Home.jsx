import React, { useState } from 'react';
import HeroLayers from './components/HeroLayers';
import HeroContent from './components/HeroContent';
import HUDDecorations from './components/HUDDecorations';

export default function Home() {
  const [replayCount, setReplayCount] = useState(0);

  const handleReplay = () => {
    setReplayCount((prev) => prev + 1);
  };

  return (
    <main id="home" className="relative w-full min-h-screen overflow-hidden">
      {/* Cinematic Video Background Animation */}
      <HeroLayers replaySignal={replayCount} />

      {/* Hero Interactive Typography, Buttons & Stats */}
      <HeroContent onReplayDomain={handleReplay} />

      {/* HUD Perimeter Decorations (Quotes, Social Dock, Scroll Indicator) */}
      <HUDDecorations />
    </main>
  );
}
