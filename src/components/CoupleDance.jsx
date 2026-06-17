import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaTimes, FaHeart, FaVideo, FaSyncAlt } from 'react-icons/fa';
import danceVideo from '../assets/dance_video.mp4';

// Custom overlay hearts specifically for the dance video modal
function DanceHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        scale: Math.random() * 0.5 + 0.5,
        duration: Math.random() * 4 + 4,
      };
      setHearts((prev) => [...prev.slice(-15), newHeart]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {hearts.map((h) => (
        <motion.svg
          key={h.id}
          className="absolute bottom-0 text-romantic-rose/40 fill-current"
          style={{ left: `${h.x}%` }}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          initial={{ y: 50, opacity: 0, scale: 0 }}
          animate={{
            y: -500,
            opacity: [0, 0.8, 0.8, 0],
            scale: h.scale,
          }}
          transition={{ duration: h.duration, ease: 'easeOut' }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      ))}
    </div>
  );
}

export default function CoupleDance() {
  const [isOpen, setIsOpen] = useState(false);
  const [rotation, setRotation] = useState(90); // Default to 90 degrees to turn vertical to horizontal
  const fgRef = useRef(null);
  const bgRef = useRef(null);

  // Synchronize background video state with foreground video controls
  const handlePlay = () => {
    if (bgRef.current) bgRef.current.play();
  };

  const handlePause = () => {
    if (bgRef.current) bgRef.current.pause();
  };

  const handleSeek = () => {
    if (bgRef.current && fgRef.current) {
      bgRef.current.currentTime = fgRef.current.currentTime;
    }
  };

  const handleRateChange = () => {
    if (bgRef.current && fgRef.current) {
      bgRef.current.playbackRate = fgRef.current.playbackRate;
    }
  };

  const handleRotate = (e) => {
    e.stopPropagation();
    setRotation((prev) => (prev + 90) % 360);
  };

  return (
    <section className="py-24 px-6 md:px-16 bg-[#130722] relative overflow-hidden flex flex-col items-center">
      {/* Decorative background glow */}
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-romantic-deepPurple/10 rounded-full blur-[100px] -z-10" />

      {/* Title */}
      <div className="max-w-3xl w-full text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold font-title text-white">❤️ Our First Couple Dance ❤️</h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-romantic-deepPink to-transparent mx-auto mt-4" />
          <p className="text-white/60 font-handwritten text-2xl mt-3 text-glow-rose">A beautiful memory in motion...</p>
        </motion.div>
      </div>

      {/* Glassmorphism Presentation Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl rounded-3xl glass-panel border border-white/10 p-8 md:p-12 relative overflow-hidden flex flex-col items-center justify-center text-center space-y-6 shadow-2xl h-[280px] md:h-[320px]"
      >
        {/* Subtle background pulse */}
        <div className="absolute inset-0 bg-gradient-to-br from-romantic-rose/10 to-romantic-purple/5 animate-pulse-slow -z-10" />

        {/* Large Decorative Icons */}
        <div className="flex items-center gap-4 text-romantic-deepPink opacity-40 text-4xl mb-2 animate-bounce" style={{ animationDuration: '3s' }}>
          <FaHeart /> <FaVideo /> <FaHeart />
        </div>

        <h3 className="text-2xl md:text-3xl font-title text-white font-semibold">Our First Couple Dance ❤️</h3>
        <p className="text-white/70 max-w-md font-sans font-light text-sm md:text-base">
          Click below to play a visual celebration of our hearts synced to the beat.
        </p>

        {/* Central Play Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-romantic-deepPink to-romantic-rose text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-romantic-rose/30 transition-all duration-300 transform hover:scale-105 active:scale-98 z-10 cursor-pointer"
        >
          <FaPlay size={14} /> Play Our First Couple Dance
        </button>
      </motion.div>

      {/* Video Modal Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#130722]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={() => setIsOpen(false)}
          >
            {/* Overlay floating hearts specifically active while modal is open */}
            <DanceHearts />

            {/* Floating Control Bar in top corner */}
            <div className="absolute top-6 right-6 flex items-center gap-3 z-50">
              {/* Rotate Button */}
              <button
                onClick={handleRotate}
                title="Rotate Video 90°"
                className="flex items-center gap-1.5 px-4 py-2.5 bg-white/5 hover:bg-white/15 rounded-full text-white transition-colors border border-white/10 text-sm font-medium cursor-pointer"
              >
                <FaSyncAlt size={14} className="animate-spin-slow" /> Rotate ({rotation}°)
              </button>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-3 bg-white/5 hover:bg-white/15 rounded-full text-white transition-colors border border-white/10 cursor-pointer"
              >
                <FaTimes size={20} />
              </button>
            </div>

            {/* Video Card Container (Landscape 16:9 Aspect Ratio Box) */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl z-40 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Blurred background mirroring video (also rotated) */}
              <video
                ref={bgRef}
                src={danceVideo}
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-105 pointer-events-none select-none transition-transform duration-300"
                style={{ transform: `rotate(${rotation}deg)` }}
              />

              {/* Main sharp video in the center */}
              <video
                ref={fgRef}
                src={danceVideo}
                controls
                autoPlay
                playsInline
                onPlay={handlePlay}
                onPause={handlePause}
                onSeeking={handleSeek}
                onSeeked={handleSeek}
                onRateChange={handleRateChange}
                className="relative z-10 max-h-full mx-auto object-contain transition-transform duration-300"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  // Swap dimensions to fit inside the landscape player when rotated 90/270
                  width: (rotation === 90 || rotation === 270) ? 'auto' : '100%',
                  height: (rotation === 90 || rotation === 270) ? '100%' : 'auto',
                  maxHeight: (rotation === 90 || rotation === 270) ? '56.25vw' : '100%',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
