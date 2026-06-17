import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaCalendarAlt, FaStar } from 'react-icons/fa';

export default function RelationshipCounter() {
  // Configured start dates
  const firstMetDate = new Date('2024-10-16T10:00:00');
  const loveStartedDate = new Date('2025-04-01T18:00:00');

  const [timeMet, setTimeMet] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [timeLove, setTimeLove] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimes = () => {
      const now = new Date();
      
      // Calculate met time
      const diffMet = now.getTime() - firstMetDate.getTime();
      if (diffMet > 0) {
        setTimeMet({
          days: Math.floor(diffMet / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diffMet / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diffMet / 1000 / 60) % 60),
          seconds: Math.floor((diffMet / 1000) % 60),
        });
      }

      // Calculate love time
      const diffLove = now.getTime() - loveStartedDate.getTime();
      if (diffLove > 0) {
        setTimeLove({
          days: Math.floor(diffLove / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diffLove / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diffLove / 1000 / 60) % 60),
          seconds: Math.floor((diffLove / 1000) % 60),
        });
      }
    };

    calculateTimes();
    const interval = setInterval(calculateTimes, 1000);

    return () => clearInterval(interval);
  }, []);

  const renderTimer = (time, title, dateStr, icon, colorGlow) => {
    const blocks = [
      { label: 'Days', value: time.days },
      { label: 'Hours', value: time.hours },
      { label: 'Mins', value: time.minutes },
      { label: 'Secs', value: time.seconds },
    ];

    return (
      <div className="flex flex-col items-center space-y-4 w-full p-6 rounded-3xl glass-card border border-white/5 shadow-xl">
        <div className="text-center flex flex-col items-center space-y-1">
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-romantic-deepPink mb-2">
            {icon}
          </div>
          <h3 className="text-lg md:text-xl font-bold font-title text-white text-glow-rose select-none">
            {title}
          </h3>
          <span className="text-xs font-semibold text-rosegold-light bg-romantic-rose/15 px-3 py-0.5 rounded-full select-none">
            {dateStr}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2.5 md:gap-3.5 w-full max-w-sm">
          {blocks.map((block) => (
            <div
              key={block.label}
              className="glass-panel p-2.5 md:p-3.5 rounded-xl border border-white/10 flex flex-col items-center relative overflow-hidden group shadow-md"
            >
              <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${colorGlow}`} />
              <span className="text-xl md:text-2xl font-bold font-sans text-white tracking-tight mb-1 select-none">
                {String(block.value).padStart(2, '0')}
              </span>
              <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-wider text-white/50 select-none">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="py-20 px-6 md:px-16 bg-[#180a29] relative overflow-hidden flex flex-col items-center">
      {/* Decorative background blur */}
      <div className="absolute top-[30%] right-[15%] w-[250px] h-[250px] bg-rosegold/5 rounded-full blur-[80px] -z-10" />

      <div className="max-w-5xl w-full text-center space-y-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-title text-white flex items-center justify-center gap-2.5">
            Every Second With You Counts <FaHeart className="text-romantic-rose animate-pulse text-2xl" />
          </h2>
          <p className="text-white/60 font-sans font-light text-sm md:text-base max-w-xl mx-auto">
            From the very first hello to the promise of forever, tracking every beautiful moment we share.
          </p>
        </motion.div>

        {/* Dual Timers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
          {/* Timer 1: First Met */}
          {renderTimer(
            timeMet,
            'Since We First Met 🗓️',
            '16 October 2024',
            <FaCalendarAlt size={16} />,
            'from-romantic-purple to-romantic-deepPurple'
          )}

          {/* Timer 2: Love Started */}
          {renderTimer(
            timeLove,
            'Since Our Love Started 💖',
            '01 April 2025',
            <FaStar className="animate-pulse" size={16} />,
            'from-romantic-rose to-romantic-deepPink'
          )}
        </div>
      </div>
    </section>
  );
}
