import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelopeOpen, FaEnvelope, FaSave, FaHeart } from 'react-icons/fa';

// Rose petal falling particle generator
function RosePetals({ count = 40 }) {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const newPetals = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // horizontal start position
      y: -10, // vertical start position
      size: Math.random() * 16 + 10, // size
      rotate: Math.random() * 360,
      duration: Math.random() * 5 + 4, // falling speed
      delay: Math.random() * 3,
      sway: Math.random() * 100 - 50, // horizontal sway
    }));
    setPetals(newPetals);
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {petals.map((petal) => (
        <motion.svg
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            width: petal.size,
            height: petal.size,
            fill: ['#ff4d6d', '#ff758f', '#ff8fa3', '#ffb3c1', '#B76E79'][Math.floor(Math.random() * 5)],
          }}
          viewBox="0 0 24 24"
          initial={{ y: '-10vh', rotate: petal.rotate, opacity: 0 }}
          animate={{
            y: '110vh',
            x: [0, petal.sway, -petal.sway / 2, petal.sway],
            rotate: petal.rotate + 360,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: "linear",
            repeat: 0,
          }}
        >
          <path d="M12 2C8.5 2 2 6.5 2 12c0 5 4.5 9 10 9s10-4 10-9c0-5.5-6.5-10-10-10zm0 18c-4.4 0-8-3.1-8-7 0-3.5 4.4-6.9 8-6.9s8 3.4 8 6.9c0 3.9-3.6 7-8 7z" />
        </motion.svg>
      ))}
    </div>
  );
}

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showPetals, setShowPetals] = useState(false);

  const defaultMessage = `My Dearest Impana,

From the moment you walked into my life, every day has been brighter, warmer, and infinitely more beautiful. You have a way of making the simplest things feel extraordinary, just by being you.

Thank you for your warmth, your endless support, and the quiet comfort of your presence. In your arms, I have found my home, my peace, and my greatest joy.

I promise to love you, support you, and walk with you hand-in-hand through all the adventures and quiet paths of life. No matter where our journey takes us, my heart will always choose you.

Yours Forever,
Raghavendra`;

  // Load message from LocalStorage
  useEffect(() => {
    const savedMsg = localStorage.getItem('love_letter_message');
    if (savedMsg) {
      setMessage(savedMsg);
    } else {
      setMessage(defaultMessage);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('love_letter_message', message);
    setIsEditing(false);
  };

  const handleOpenClose = () => {
    if (!isOpen) {
      setIsOpen(true);
      setShowPetals(true);
      // Turn off petal shower after 8 seconds so it doesn't run forever
      setTimeout(() => setShowPetals(false), 8000);
    } else {
      setIsOpen(false);
      setShowPetals(false);
    }
  };

  return (
    <section id="messages" className="py-24 px-6 md:px-16 bg-[#180a29] relative overflow-hidden flex flex-col items-center">
      {showPetals && <RosePetals count={45} />}

      <div className="max-w-3xl w-full text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold font-title text-white">Love Letter For You</h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-romantic-deepPink to-transparent mx-auto mt-4" />
          <p className="text-white/60 font-handwritten text-2xl mt-3 text-glow-rose">A small secret message sealed with a heart...</p>
        </motion.div>
      </div>

      {/* Sealed Envelope / Letter Container */}
      <div className="w-full max-w-2xl relative flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Envelope Sealed View */
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full aspect-[1.6/1] max-w-lg bg-gradient-to-br from-rosegold to-rosegold-dark rounded-2xl shadow-2xl flex flex-col items-center justify-center border border-white/20 p-8 cursor-pointer group hover:scale-[1.03] transition-transform duration-300 relative overflow-hidden"
              onClick={handleOpenClose}
            >
              {/* Back side envelope fold lines */}
              <div className="absolute inset-0 border-[2px] border-white/10 rounded-2xl pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-[60%] border-b-[2px] border-white/10 origin-top transform rotate-[15deg] translate-y-[-10px] pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-[60%] border-b-[2px] border-white/10 origin-top transform -rotate-[15deg] translate-y-[-10px] pointer-events-none" />

              <div className="flex flex-col items-center space-y-4 z-10">
                <FaEnvelope className="text-white text-5xl md:text-6xl animate-bounce text-glow-gold" style={{ animationDuration: '3s' }} />
                <h3 className="text-xl md:text-2xl font-title text-white font-semibold">For My Special Person</h3>
                <span className="text-white/70 text-xs md:text-sm font-light uppercase tracking-widest">Click to break seal</span>
              </div>

              {/* Heart Seal */}
              <div className="absolute bottom-6 p-4 rounded-full bg-romantic-deepPink text-white shadow-lg border border-white/20 transform group-hover:scale-110 transition-transform duration-300">
                <FaHeart size={20} className="animate-pulse" />
              </div>
            </motion.div>
          ) : (
            /* Letter Sheet View */
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, type: 'spring', damping: 20 }}
              className="w-full glass-panel rounded-2xl shadow-2xl border border-white/10 p-6 md:p-10 relative"
            >
              {/* Letter Controls */}
              <div className="flex justify-between items-center mb-6">
                <button
                  onClick={handleOpenClose}
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10"
                >
                  <FaEnvelopeOpen /> Seal Letter
                </button>

                {isEditing ? (
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-full shadow-lg font-semibold transition-colors"
                  >
                    <FaSave /> Save Changes
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-1.5 text-xs text-rosegold-light hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-1.5 rounded-full border border-white/10"
                  >
                    ✏️ Edit Letter
                  </button>
                )}
              </div>

              {/* Message Content */}
              <div className="min-h-[280px] text-left">
                {isEditing ? (
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full min-h-[300px] bg-black/40 border border-white/10 rounded-xl p-4 text-white font-handwritten text-xl leading-relaxed focus:outline-none focus:border-romantic-deepPink transition-colors"
                  />
                ) : (
                  <div className="font-handwritten text-xl md:text-2xl text-rosegold-light leading-relaxed whitespace-pre-wrap px-2 py-4 select-text">
                    {message}
                  </div>
                )}
              </div>

              {/* Little Footer Heart Icon inside Letter */}
              <div className="flex justify-center mt-6 select-none opacity-40">
                <FaHeart size={20} className="text-romantic-rose animate-pulse" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
