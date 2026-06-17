import React from 'react';
import { motion } from 'framer-motion';

import BackgroundEffects from './components/BackgroundEffects';
import Watermark from './components/Watermark';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import Gallery from './components/Gallery';
import CoupleDance from './components/CoupleDance';
import MemoryQuote from './components/MemoryQuote';
import FavoritePerson from './components/FavoritePerson';
import LoveLetter from './components/LoveLetter';
import InteractiveActions from './components/InteractiveActions';
import RelationshipCounter from './components/RelationshipCounter';
import MemoryWall from './components/MemoryWall';
import MusicPlayer from './components/MusicPlayer';

import './App.css';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#130722] text-white selection:bg-romantic-deepPink selection:text-white overflow-hidden font-sans">
      {/* Background stardust, hearts & glow lights */}
      <BackgroundEffects />

      {/* Semi-transparent watermark couple hugging in the background */}
      <Watermark />

      {/* Floating music controller */}
      <MusicPlayer />

      {/* Glassmorphic responsive Navigation */}
      <Navbar />

      {/* Full screen Hero section */}
      <Hero />

      {/* Journey Timeline */}
      <OurStory />

      {/* Live relationship counting block */}
      <RelationshipCounter />

      {/* Romantic Transition Quote */}
      <MemoryQuote />

      {/* Illustrated storybook gallery */}
      <Gallery />

      {/* Our First Couple Dance Section */}
      <CoupleDance />

      {/* Highlight Favorite Person card */}
      <FavoritePerson />

      {/* Custom interactive action room */}
      <InteractiveActions />

      {/* Virtual Memory sticky note wall */}
      <MemoryWall />

      {/* Sealed editable love letter */}
      <LoveLetter />

      {/* Elegant Footer */}
      <footer className="w-full py-12 bg-black/40 border-t border-white/5 relative z-10 text-center px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
          <p className="font-handwritten text-3xl text-glow-rose text-rosegold-light select-none">
            Made with ❤️ for the most special person in my life
          </p>
          <p className="text-white/40 text-xs font-light tracking-widest uppercase select-none">
            © {new Date().getFullYear()} • Hand-crafted with Love by Raghavendra
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
