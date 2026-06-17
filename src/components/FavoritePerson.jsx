import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';
import coupleSitting from '../assets/couple_sitting.png';

export default function FavoritePerson() {
  return (
    <section className="py-20 px-6 md:px-16 bg-[#130722] relative overflow-hidden flex items-center justify-center">
      {/* Decorative Blur */}
      <div className="absolute top-[40%] left-[10%] w-[300px] h-[300px] bg-romantic-purple/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-5xl mx-auto w-full glass-panel rounded-3xl p-8 md:p-12 border border-white/10 flex flex-col md:flex-row items-center gap-12 relative">
        {/* Floating Heart Decor */}
        <div className="absolute top-4 right-6 text-romantic-deepPink/20 text-5xl select-none animate-pulse">❤️</div>

        {/* Left Side: Quote Box */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-romantic-deepPink text-lg font-handwritten font-bold flex items-center justify-center md:justify-start gap-2">
              My Favorite Person <FaHeart size={14} className="animate-pulse" />
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-title text-white leading-tight">
              Together is my <br />
              <span className="font-handwritten text-rosegold-light text-glow-gold text-4xl md:text-6xl font-normal block mt-2">
                favorite place to be.
              </span>
            </h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-romantic-rose to-transparent mx-auto md:mx-0 my-4" />
            <p className="text-white/75 font-sans font-light leading-relaxed text-sm md:text-base">
              You make ordinary days extraordinary. Thank you for your love, your smile, and for being my safe place. Every single second spent next to you is a memory I will cherish forever.
            </p>
            <p className="text-romantic-pink font-handwritten text-3xl pt-2 text-glow-rose">
              I love you ♡
            </p>
          </motion.div>
        </div>

        {/* Right Side: Portrait illustration inside a beautiful romantic frame */}
        <div className="w-full md:w-1/2 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative p-3 bg-white/5 border border-white/10 rounded-2xl shadow-2xl max-w-[320px] md:max-w-[360px] group overflow-hidden"
          >
            {/* Glowing background inside frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-romantic-rose/10 to-romantic-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="rounded-xl overflow-hidden aspect-[4/5] bg-gradient-to-b from-[#250e39] to-[#130722] flex items-center justify-center p-4">
              <img
                src={coupleSitting}
                alt="Favorite Person Illustration"
                className="max-h-full max-w-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] group-hover:scale-102 transition-transform duration-500 select-none"
              />
            </div>
            
            <div className="text-center pt-4 pb-2">
              <span className="font-handwritten text-xl text-rosegold-light text-glow-gold">
                Us, dreaming together...
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
