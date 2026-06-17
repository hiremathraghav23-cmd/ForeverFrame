import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';
import coupleStanding from '../assets/couple_standing.png';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 pt-28 md:pt-16 pb-12 overflow-hidden bg-gradient-to-b from-[#250d37] via-[#4f216f] to-[#130722]">
      {/* Background Decorative Glows */}
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-romantic-rose/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-romantic-purple/10 rounded-full blur-[120px] -z-10" />

      {/* Left Text Content */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <span className="text-rosegold-light text-sm font-semibold tracking-widest uppercase block">My Dearest Love</span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white font-sans">
            Every moment <br className="hidden md:inline"/>with you <br />
            <span className="font-handwritten text-romantic-deepPink text-5xl md:text-7xl font-normal block md:inline text-glow-rose mt-2 md:mt-0">
              feels like magic ❤️
            </span>
          </h1>
          <p className="text-white/80 max-w-md text-base md:text-lg font-light leading-relaxed">
            Thank you for being my today and all of my tomorrows.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a
            href="#story"
            className="flex items-center gap-2 bg-gradient-to-r from-romantic-deepPink to-romantic-rose text-white px-8 py-3.5 rounded-full font-semibold shadow-lg shadow-romantic-rose/30 hover:shadow-romantic-rose/50 hover:scale-105 transition-all duration-300"
          >
            <FaHeart className="text-xs animate-bounce" /> Our Story
          </a>
        </motion.div>
      </div>

      {/* Right Content / Illustration */}
      <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center justify-center relative mt-12 md:mt-0 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative max-w-[280px] sm:max-w-[320px] md:max-w-[420px]"
        >
          {/* Glowing Aura behind image */}
          <div className="absolute inset-0 bg-gradient-to-r from-romantic-rose/25 to-romantic-purple/20 rounded-full blur-[40px] -z-10 transform scale-90" />
          <img
            src={coupleStanding}
            alt="Cartoon Standing Couple in RCB Jerseys"
            className="w-full object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] animate-float"
          />
        </motion.div>

        {/* Right Info Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 md:mt-0 md:absolute md:-right-6 md:top-1/4 p-5 rounded-2xl glass-card text-center max-w-[200px]"
        >
          <div className="text-romantic-deepPink text-2xl mb-1">❤️</div>
          <h3 className="font-handwritten text-2xl text-white">Together Since</h3>
          <p className="font-title italic text-glow-gold text-lg my-1 text-rosegold-light">Forever</p>
          <div className="h-[1px] w-12 bg-white/20 mx-auto my-2" />
          <p className="text-xs text-white/60 font-light">Countless memories, endless love!</p>
        </motion.div>
      </div>
    </section>
  );
}
