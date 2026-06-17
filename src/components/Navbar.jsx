import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaHeart } from 'react-icons/fa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#story' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Memories', href: '#memories' },
    { label: 'Messages', href: '#messages' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3.5 rounded-2xl glass-panel">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2 font-handwritten text-3xl text-white text-glow-rose font-bold">
          You & Me <FaHeart className="text-romantic-deepPink text-lg animate-pulse" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/80 hover:text-white transition-colors duration-200 relative group text-sm tracking-wide"
            >
              {item.label}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-romantic-deepPink transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#foryou"
            className="flex items-center gap-2 bg-gradient-to-r from-romantic-deepPink to-romantic-rose text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:shadow-[0_0_15px_rgba(255,20,147,0.5)] transition-all duration-300 transform hover:scale-105"
          >
            <FaHeart /> For You
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-romantic-pink focus:outline-none transition-colors"
          >
            {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Links Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 py-6 rounded-2xl glass-panel-heavy z-40 flex flex-col items-center gap-5 md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-white/90 hover:text-romantic-pink text-lg font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#foryou"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 bg-gradient-to-r from-romantic-deepPink to-romantic-rose text-white px-6 py-3 rounded-full text-base font-semibold shadow-lg"
            >
              <FaHeart /> For You
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
