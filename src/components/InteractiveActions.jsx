import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaCloudSun, FaMoon, FaHeart, FaSmileWink, FaUserFriends } from 'react-icons/fa';
import confetti from 'canvas-confetti';

import coupleStanding from '../assets/couple_standing.png';
import coupleHugging from '../assets/couple_hugging.png';
import coupleKissing from '../assets/couple_kissing.png';

export default function InteractiveActions() {
  const [activeAction, setActiveAction] = useState(null);
  const [message, setMessage] = useState('');

  const triggerConfetti = (colors = ['#FF69B4', '#FF1493', '#D8B4F8']) => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.75 },
      colors: colors,
      disableForReducedMotion: true,
    });
  };

  const handleAction = (actionType) => {
    setActiveAction(actionType);

    if (actionType === 'morning') {
      setMessage('Good Morning My Love ❤️');
      triggerConfetti(['#FBBF24', '#F59E0B', '#FFC0CB']);
    } else if (actionType === 'afternoon') {
      setMessage('Thinking of you ❤️');
      triggerConfetti(['#F3F4F6', '#FFE4E6', '#F472B6']);
    } else if (actionType === 'night') {
      setMessage('Sweet Dreams My Love ❤️');
      triggerConfetti(['#818CF8', '#A78BFA', '#D8B4F8']);
    } else if (actionType === 'heart') {
      setMessage('A heart just for you ❤️');
      triggerConfetti(['#FF1493', '#FF69B4', '#FF4D6D', '#FF758F']);
    } else if (actionType === 'kiss') {
      setMessage('Muah ❤️');
      // Trigger a kiss confetti burst after characters meet (approx 1.2s)
      setTimeout(() => {
        triggerConfetti(['#FF1493', '#FF69B4', '#FF8FA3']);
      }, 1200);
    } else if (actionType === 'hug') {
      setMessage('Sending you the biggest hug! 🤗❤️');
      // Trigger hug confetti
      setTimeout(() => {
        triggerConfetti(['#FFC0CB', '#D8B4F8', '#B76E79', '#FF69B4']);
      }, 1200);
    }

    // Auto reset after 5 seconds for Kiss/Hug, 3 seconds for others
    const delay = (actionType === 'kiss' || actionType === 'hug') ? 5000 : 3000;
    setTimeout(() => {
      setActiveAction(null);
      setMessage('');
    }, delay);
  };

  // Avatar CSS values to crop boy and girl from standing picture
  // Boy is left-ish, girl is right-ish
  const boyAvatarStyle = {
    backgroundImage: `url(${coupleStanding})`,
    backgroundPosition: '22% 12%',
    backgroundSize: '240%',
  };

  const girlAvatarStyle = {
    backgroundImage: `url(${coupleStanding})`,
    backgroundPosition: '78% 18%',
    backgroundSize: '240%',
  };

  return (
    <section id="foryou" className="py-24 px-6 md:px-16 bg-[#130722] relative overflow-hidden flex flex-col items-center">
      {/* Decorative Glows */}
      <div className="absolute bottom-[10%] left-[-5%] w-[250px] h-[250px] bg-romantic-deepPink/10 rounded-full blur-[80px] -z-10" />

      <div className="max-w-4xl w-full text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold font-title text-white">Interactive Love Room</h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-romantic-deepPink to-transparent mx-auto mt-4" />
          <p className="text-white/60 font-handwritten text-2xl mt-3 text-glow-rose">Interact and send real-time love gestures...</p>
        </motion.div>
      </div>

      {/* Animation Stage / Theater Box */}
      <div className="w-full max-w-2xl h-[280px] md:h-[350px] rounded-3xl glass-panel border border-white/10 relative overflow-hidden flex flex-col items-center justify-center mb-12 shadow-2xl">
        {/* Stage Background gradients changing based on actions */}
        <div className={`absolute inset-0 transition-all duration-1000 ease-in-out -z-10 ${
          activeAction === 'morning' ? 'bg-gradient-to-b from-amber-500/20 via-orange-400/10 to-transparent' :
          activeAction === 'afternoon' ? 'bg-gradient-to-b from-yellow-300/10 via-amber-300/5 to-transparent' :
          activeAction === 'night' ? 'bg-gradient-to-b from-[#1b204e]/40 via-[#2f1f54]/20 to-transparent' :
          'bg-gradient-to-b from-romantic-deepPurple/10 via-romantic-rose/5 to-transparent'
        }`} />

        {/* Action Elements rendering */}
        <AnimatePresence mode="wait">
          {activeAction === 'morning' && (
            <motion.div
              key="morning-anim"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex flex-col items-center space-y-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="text-amber-400 text-7xl drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]"
              >
                <FaSun />
              </motion.div>
              <h3 className="text-2xl font-handwritten text-white text-glow-rose font-semibold">{message}</h3>
            </motion.div>
          )}

          {activeAction === 'afternoon' && (
            <motion.div
              key="afternoon-anim"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex flex-col items-center space-y-4"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-orange-300 text-7xl drop-shadow-[0_0_15px_rgba(253,186,116,0.6)]"
              >
                <FaCloudSun />
              </motion.div>
              <h3 className="text-2xl font-handwritten text-white text-glow-rose font-semibold">{message}</h3>
            </motion.div>
          )}

          {activeAction === 'night' && (
            <motion.div
              key="night-anim"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex flex-col items-center space-y-4"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="text-indigo-300 text-7xl drop-shadow-[0_0_15px_rgba(165,180,252,0.6)]"
              >
                <FaMoon />
              </motion.div>
              <h3 className="text-2xl font-handwritten text-white text-glow-rose font-semibold">{message}</h3>
            </motion.div>
          )}

          {activeAction === 'heart' && (
            <motion.div
              key="heart-anim"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex flex-col items-center space-y-4"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-romantic-rose text-7xl drop-shadow-[0_0_15px_rgba(255,20,147,0.6)]"
              >
                <FaHeart />
              </motion.div>
              <h3 className="text-2xl font-handwritten text-white text-glow-rose font-semibold">{message}</h3>
            </motion.div>
          )}

          {activeAction === 'kiss' && (
            <div key="kiss-anim" className="w-full h-full flex flex-col items-center justify-between p-6">
              {/* Walking and Kissing Scene Stage */}
              <div className="w-full flex-grow relative flex items-center justify-center">
                {/* Stage Ground Line */}
                <div className="absolute bottom-6 left-10 right-10 h-[1px] bg-white/10" />

                {/* Left: Boy Avatar, walking to girl */}
                <motion.div
                  initial={{ x: -120, opacity: 1 }}
                  animate={{ x: -30 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="absolute bottom-6 w-16 h-16 rounded-full border border-white/20 shadow-lg overflow-hidden"
                  style={boyAvatarStyle}
                />

                {/* Right: Girl Avatar, waiting */}
                <motion.div
                  initial={{ x: 120, opacity: 1 }}
                  animate={{ x: 30 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="absolute bottom-6 w-16 h-16 rounded-full border border-white/20 shadow-lg overflow-hidden"
                  style={girlAvatarStyle}
                />

                {/* Kiss image crossfade at the moment of contact */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 0, 1], scale: [0.8, 0.8, 1.1, 1] }}
                  transition={{ duration: 2.2, times: [0, 0.55, 1] }}
                  className="absolute bottom-6 w-40 h-40 flex items-center justify-center"
                >
                  <img
                    src={coupleKissing}
                    alt="Cheek Kiss Illustration"
                    className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
                  />
                </motion.div>
              </div>
              <h3 className="text-2xl font-handwritten text-white text-glow-rose font-semibold z-10">{message}</h3>
            </div>
          )}

          {activeAction === 'hug' && (
            <div key="hug-anim" className="w-full h-full flex flex-col items-center justify-between p-6">
              <div className="w-full flex-grow relative flex items-center justify-center">
                {/* Stage Ground Line */}
                <div className="absolute bottom-6 left-10 right-10 h-[1px] bg-white/10" />

                {/* Left: Boy Avatar, walking to center */}
                <motion.div
                  initial={{ x: -140, opacity: 1 }}
                  animate={{ x: -25 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="absolute bottom-6 w-16 h-16 rounded-full border border-white/20 shadow-lg overflow-hidden"
                  style={boyAvatarStyle}
                />

                {/* Right: Girl Avatar, walking to center */}
                <motion.div
                  initial={{ x: 140, opacity: 1 }}
                  animate={{ x: 25 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="absolute bottom-6 w-16 h-16 rounded-full border border-white/20 shadow-lg overflow-hidden"
                  style={girlAvatarStyle}
                />

                {/* Hug image crossfade at the moment of contact */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 0, 1], scale: [0.8, 0.8, 1.1, 1] }}
                  transition={{ duration: 2.2, times: [0, 0.55, 1] }}
                  className="absolute bottom-6 w-40 h-40 flex items-center justify-center"
                >
                  <img
                    src={coupleHugging}
                    alt="Hugging Illustration"
                    className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
                  />
                </motion.div>
              </div>
              <h3 className="text-2xl font-handwritten text-white text-glow-rose font-semibold z-10">{message}</h3>
            </div>
          )}

          {activeAction === null && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center p-6 space-y-3"
            >
              <FaHeart className="text-romantic-rose/30 text-5xl animate-pulse" />
              <p className="text-white/60 font-sans font-light text-sm md:text-base max-w-sm">
                Select one of the actions below to trigger custom animations, floating elements, and romantic stardust.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Buttons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 w-full max-w-2xl font-sans">
        <button
          onClick={() => handleAction('morning')}
          disabled={activeAction !== null}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500/20 to-orange-400/20 hover:from-amber-500/35 hover:to-orange-400/35 border border-amber-500/30 text-white rounded-2xl py-4 font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.03]"
        >
          <FaSun className="text-amber-400 text-base" /> Good Morning
        </button>

        <button
          onClick={() => handleAction('afternoon')}
          disabled={activeAction !== null}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400/20 to-yellow-300/20 hover:from-orange-400/35 hover:to-yellow-300/35 border border-orange-400/30 text-white rounded-2xl py-4 font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.03]"
        >
          <FaCloudSun className="text-orange-300 text-base" /> Good Afternoon
        </button>

        <button
          onClick={() => handleAction('night')}
          disabled={activeAction !== null}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500/20 to-purple-400/20 hover:from-indigo-500/35 hover:to-purple-400/35 border border-indigo-500/30 text-white rounded-2xl py-4 font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.03]"
        >
          <FaMoon className="text-indigo-300 text-base" /> Good Night
        </button>

        <button
          onClick={() => handleAction('heart')}
          disabled={activeAction !== null}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-romantic-rose/20 to-romantic-deepPink/20 hover:from-romantic-rose/35 hover:to-romantic-deepPink/35 border border-romantic-rose/30 text-white rounded-2xl py-4 font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.03]"
        >
          <FaHeart className="text-romantic-rose text-sm animate-pulse" /> Send Heart
        </button>

        <button
          onClick={() => handleAction('kiss')}
          disabled={activeAction !== null}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500/20 to-romantic-rose/20 hover:from-pink-500/35 hover:to-romantic-rose/35 border border-pink-500/30 text-white rounded-2xl py-4 font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.03]"
        >
          <FaSmileWink className="text-pink-400 text-sm" /> Send Kiss
        </button>

        <button
          onClick={() => handleAction('hug')}
          disabled={activeAction !== null}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500/20 to-romantic-purple/20 hover:from-purple-500/35 hover:to-romantic-purple/35 border border-purple-500/30 text-white rounded-2xl py-4 font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.03]"
        >
          <FaUserFriends className="text-purple-300 text-sm" /> Hug Me
        </button>
      </div>
    </section>
  );
}
