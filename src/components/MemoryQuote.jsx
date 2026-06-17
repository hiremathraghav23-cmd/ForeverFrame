import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

export default function MemoryQuote() {
  return (
    <section className="w-full py-20 px-6 bg-gradient-to-r from-[#1b0a2f] via-[#2a0e46] to-[#1b0a2f] flex items-center justify-center text-center relative overflow-hidden border-y border-white/5 select-none z-10">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[180px] bg-romantic-rose/10 rounded-full blur-[90px] -z-10 animate-pulse-slow" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl space-y-4"
      >
        <div className="flex justify-center text-romantic-deepPink/60 text-2xl animate-bounce">
          <FaHeart className="text-glow-rose" />
        </div>
        <p className="font-handwritten text-3xl md:text-5xl text-glow-rose text-rosegold-light leading-relaxed font-bold">
          "From strangers to friends,<br />
          from friends to forever.<br />
          Every memory with you is my favorite memory. ❤️"
        </p>
      </motion.div>
    </section>
  );
}
