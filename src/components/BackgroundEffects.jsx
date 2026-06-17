import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BackgroundEffects() {
  const [hearts, setHearts] = useState([]);
  const [fireflies, setFireflies] = useState([]);

  // Generate initial fireflies
  useEffect(() => {
    const initialFireflies = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 2,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 5,
    }));
    setFireflies(initialFireflies);

    // Periodically spawn floating hearts
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100, // percentage width
        scale: Math.random() * 0.6 + 0.4,
        duration: Math.random() * 8 + 8, // speed
        color: ['#FFC0CB', '#FF69B4', '#FF1493', '#D8B4F8', '#B76E79'][Math.floor(Math.random() * 5)],
      };
      setHearts((prev) => [...prev.slice(-25), newHeart]); // limit to 25 active hearts to keep it smooth
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Gradient Blurs (Soft Glowing Lights) */}
      <div className="absolute top-[15%] left-[5%] w-[250px] md:w-[450px] h-[250px] md:h-[450px] bg-romantic-deepPurple/15 rounded-full blur-[80px] md:blur-[130px] animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-romantic-rose/10 rounded-full blur-[90px] md:blur-[140px] animate-pulse-slow" style={{ animationDelay: '2.5s' }} />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-rosegold/8 rounded-full blur-[100px] md:blur-[150px] animate-pulse-slow" style={{ animationDelay: '1.2s' }} />

      {/* Fireflies (twinkling dots) */}
      {fireflies.map((ff) => (
        <motion.div
          key={ff.id}
          className="absolute bg-amber-100/50 rounded-full"
          style={{
            left: `${ff.x}%`,
            top: `${ff.y}%`,
            width: ff.size,
            height: ff.size,
            boxShadow: '0 0 6px 2px rgba(253, 230, 138, 0.4)',
          }}
          animate={{
            y: [0, -40, 0, -20, 0],
            x: [0, 20, -20, 15, 0],
            opacity: [0.1, 0.8, 0.3, 0.8, 0.1],
          }}
          transition={{
            duration: ff.duration,
            repeat: Infinity,
            delay: ff.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Floating Hearts */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.svg
            key={heart.id}
            className="absolute bottom-0"
            style={{
              left: `${heart.x}%`,
              fill: heart.color,
            }}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            initial={{ y: '10vh', opacity: 0, scale: 0 }}
            animate={{
              y: '-110vh',
              opacity: [0, 0.6, 0.6, 0],
              x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50],
              scale: heart.scale,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: heart.duration,
              ease: "easeOut",
            }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
}
